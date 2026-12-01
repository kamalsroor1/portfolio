/**
 * One WebGL context for every 3D scene on the page.
 *
 * Phones cap how many live WebGL contexts a page may hold (often 8–16), and the mockup
 * created one per canvas (~12). Here a single off-screen WebGLRenderer draws each visible
 * scene into a corner of its drawing buffer, then copies the pixels into that scene's
 * own 2D <canvas>, which stays in normal document flow (so it scrolls natively — no lag
 * against the page, unlike a fixed overlay canvas).
 *
 * Scenes only render while on screen. With `prefers-reduced-motion` each scene renders a
 * single, final frame when it scrolls into view and never animates.
 */
import * as THREE from "three";

export interface SceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  canvas: HTMLCanvasElement;
  reduce: boolean;
  mobile: boolean;
  /** Ask the engine for frames again (for scenes that sleep, e.g. the chat RAG view). */
  wake: () => void;
}

export interface SceneApi {
  /** t = seconds since the scene started, progress = 0 when the canvas enters at the bottom, 1 when it leaves at the top. */
  update(t: number, progress: number): void;
  resize?(width: number, height: number): void;
  /** Return false to stop asking for frames (the scene can call ctx.wake() later). Default: always active while visible. */
  active?(): boolean;
  dispose?(): void;
}

export interface MountOptions {
  fov?: number;
  /** Render even when the canvas is display:none-free but outside the viewport (fixed overlays). */
  alwaysVisible?: boolean;
  /** Override the device-pixel-ratio cap for this view. */
  maxDpr?: number;
}

type Build = (ctx: SceneContext) => SceneApi;

interface View {
  canvas: HTMLCanvasElement;
  ctx2d: CanvasRenderingContext2D;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  api: SceneApi;
  clock: THREE.Clock;
  visible: boolean;
  w: number; // drawing-buffer pixels
  h: number;
  dpr: number;
  dirty: boolean;
  opts: MountOptions;
  io?: IntersectionObserver;
  ro?: ResizeObserver;
  measure?: () => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export class SharedEngine {
  readonly renderer: THREE.WebGLRenderer;
  reduce: boolean;
  readonly mobile: boolean;
  software = false;
  private views = new Set<View>();
  private raf = 0;
  private bufW = 1;
  private bufH = 1;
  private maxSize = 4096;

  constructor() {
    this.reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.mobile = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    const glCanvas = document.createElement("canvas");
    this.renderer = new THREE.WebGLRenderer({
      canvas: glCanvas,
      antialias: !this.mobile,
      alpha: true,
      powerPreference: this.mobile ? "low-power" : "high-performance",
    });
    this.renderer.setPixelRatio(1); // sizes below are already in device pixels
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.autoClear = false;
    const gl = this.renderer.getContext();
    // CPU-only WebGL (no GPU / blocklisted driver): every animated frame would be a long task,
    // so draw each scene once, like reduced motion.
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    this.software = /swiftshader|llvmpipe|software|softpipe/i.test(gpu) && !/[?&]gl=force/.test(location.search);
    if (this.software) this.reduce = true;
    this.maxSize = Math.min(4096, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number, gl.getParameter(gl.MAX_VIEWPORT_DIMS)[0] as number);
    glCanvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.stop();
      document.documentElement.classList.remove("webgl");
    });
  }

  mount(canvas: HTMLCanvasElement | null, build: Build, opts: MountOptions = {}): (() => void) | undefined {
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(opts.fov ?? 30, 1, 0.1, 100);
    const view: View = {
      canvas, ctx2d, scene, camera,
      api: { update() {} },
      clock: new THREE.Clock(),
      visible: !!opts.alwaysVisible,
      w: 1, h: 1, dpr: 1, dirty: true, opts,
    };
    view.api = build({ scene, camera, canvas, reduce: this.reduce, mobile: this.mobile, wake: () => this.wake(view) });
    this.views.add(view);

    const measure = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const cap = opts.maxDpr ?? (this.mobile ? 1.5 : 2);
      view.dpr = Math.min(window.devicePixelRatio || 1, cap);
      // never ask for a drawing buffer bigger than the GPU allows (huge viewports, full-page captures)
      view.dpr = Math.min(view.dpr, this.maxSize / r.width, this.maxSize / r.height);
      view.w = Math.max(1, Math.round(r.width * view.dpr));
      view.h = Math.max(1, Math.round(r.height * view.dpr));
      canvas.width = view.w;
      canvas.height = view.h;
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      view.api.resize?.(r.width, r.height);
      view.dirty = true;
      this.wake(view);
    };
    view.measure = measure;
    measure();
    view.ro = new ResizeObserver(measure);
    view.ro.observe(canvas);

    if (!opts.alwaysVisible) {
      view.io = new IntersectionObserver(([e]) => {
        view.visible = e.isIntersecting;
        if (view.visible) this.wake(view);
      }, { rootMargin: "120px 0px" });
      view.io.observe(canvas);
    }
    // first frame so the canvas is never blank while waiting for the loop
    view.api.update(this.reduce ? 99 : 0, this.progress(view));
    this.draw(view);

    return () => {
      view.io?.disconnect();
      view.ro?.disconnect();
      view.api.dispose?.();
      this.views.delete(view);
    };
  }

  /** 0 when the canvas enters at the bottom of the viewport, 1 when it leaves at the top. */
  private progress(v: View) {
    const b = v.canvas.getBoundingClientRect();
    return clamp01((innerHeight - b.top) / (innerHeight + b.height));
  }

  private wake(view: View) {
    // canvases hidden at mount (closed chat, CV card) get their real size on first wake
    if (view.w <= 1) view.measure?.();
    if (this.reduce) {
      // one final, static frame
      if (view.visible || view.opts.alwaysVisible) {
        view.api.update(99, 1);
        this.draw(view);
      }
      return;
    }
    if (!this.raf) this.raf = requestAnimationFrame(this.loop);
  }

  private loop = () => {
    this.raf = 0;
    let any = false;
    for (const v of this.views) {
      if (!v.visible) continue;
      if (v.api.active && !v.api.active()) continue;
      v.api.update(v.clock.getElapsedTime(), this.progress(v));
      this.draw(v);
      any = true;
    }
    if (any) this.raf = requestAnimationFrame(this.loop);
  };

  private draw(v: View) {
    const { w, h } = v;
    if (w > this.bufW || h > this.bufH) {
      this.bufW = Math.max(this.bufW, w);
      this.bufH = Math.max(this.bufH, h);
      this.renderer.setSize(this.bufW, this.bufH, false);
    }
    const r = this.renderer;
    r.setViewport(0, 0, w, h);
    r.setScissor(0, 0, w, h);
    r.setScissorTest(true);
    r.clear();
    r.render(v.scene, v.camera);
    // GL origin is bottom-left; the rendered block sits at the bottom of the buffer
    v.ctx2d.clearRect(0, 0, w, h);
    v.ctx2d.drawImage(r.domElement, 0, this.bufH - h, w, h, 0, 0, w, h);
    v.dirty = false;
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
}
