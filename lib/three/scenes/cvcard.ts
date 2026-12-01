import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";

const W = 300;
const H = 400;

/** #10 CV card (desktop + hover only): hovering "Download CV" swings the first CV page out. */
export function cvcardScene({ scene, camera, canvas, wake }: SceneContext): SceneApi {
  camera.aspect = W / H; // the canvas is display:none at mount, so the engine can't measure it yet
  camera.updateProjectionMatrix();
  camera.position.set(0, 0, 6.4);

  const tex = new THREE.TextureLoader().load("/images/cv-page-1.webp", () => wake());
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const white = new THREE.MeshBasicMaterial({ color: 0xe9e5dd });
  const front = new THREE.MeshBasicMaterial({ map: tex });
  const page = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.97, 0.025), [white, white, white, white, front, white]);
  scene.add(page);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 3.1),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 }),
  );
  shadow.position.set(0.15, -0.15, -0.3);
  scene.add(shadow);

  let target = 0;
  let k = 0;
  let running = false;

  // delegated mouseenter/mouseleave on a[data-cv-link], so links rendered or re-rendered later still work
  const linkOf = (n: EventTarget | null) => (n instanceof Element ? n.closest<HTMLAnchorElement>("a[data-cv-link]") : null);
  const over = (e: MouseEvent) => {
    const a = linkOf(e.target);
    if (!a || linkOf(e.relatedTarget) === a) return;
    const b = a.getBoundingClientRect();
    canvas.style.left = Math.min(innerWidth - (W + 10), Math.max(10, b.left + b.width / 2 - W / 2)) + "px";
    canvas.style.top = (b.top > H + 20 ? b.top - (H + 5) : b.bottom + 8) + "px";
    canvas.style.display = "block";
    target = 1;
    running = true;
    wake();
  };
  const out = (e: MouseEvent) => {
    const a = linkOf(e.target);
    if (!a || linkOf(e.relatedTarget) === a) return;
    target = 0;
  };
  document.addEventListener("mouseover", over, { passive: true });
  document.addEventListener("mouseout", out, { passive: true });

  return {
    active: () => running,
    update(t) {
      if (!running) return;
      k += (target - k) * 0.12;
      page.rotation.y = -1.45 + k * 1.2 + Math.sin(t / 0.7) * 0.04 * k;
      page.rotation.x = (1 - k) * 0.3;
      page.position.y = (1 - k) * -0.6;
      shadow.material.opacity = 0.35 * k;
      canvas.style.opacity = String(Math.min(1, k * 1.4));
      if (!target && Math.abs(target - k) <= 0.002) {
        k = 0;
        running = false;
        canvas.style.display = "none";
      }
    },
    dispose() {
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      canvas.style.display = "none";
    },
  };
}
