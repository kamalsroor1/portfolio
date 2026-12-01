import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { fonts, palette } from "../helpers";

const TEXT = "KAMAL SROOR";
const TW = 640;
const TH = 110;

/** #8 Name wall: KAMAL SROOR in small cubes that scatter around the cursor and settle back. */
export function nameScene({ scene, camera, canvas, mobile, wake }: SceneContext): SceneApi {
  const { gold } = palette;
  camera.position.set(0, 0, 12);
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(2, 4, 8);
  scene.add(sun);

  const step = mobile ? 7 : 5;
  const unit = 34; // canvas px per world unit (same letter size on every device)
  const cube = 0.12 * (step / 5); // bigger cubes when sampled sparser, so the letters stay solid
  const geo = new THREE.BoxGeometry(cube, cube, cube);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.5 });

  // sampled state, flat typed arrays (no per-frame allocations)
  let N = 0;
  let home = new Float32Array(0);
  let cur = new Float32Array(0);
  let vel = new Float32Array(0);
  let mesh: THREE.InstancedMesh | null = null;

  const sample = () => {
    const tc = document.createElement("canvas");
    tc.width = TW;
    tc.height = TH;
    const tx = tc.getContext("2d", { willReadFrequently: true });
    if (!tx) return;
    const family = fonts().sans;
    let fs = 96;
    do { tx.font = `800 ${fs}px ${family}`; fs -= 4; } while (tx.measureText(TEXT).width > 600 && fs > 20);
    tx.textBaseline = "middle";
    tx.textAlign = "center";
    tx.fillStyle = "#fff";
    tx.fillText(TEXT, TW / 2, 58);
    const data = tx.getImageData(0, 0, TW, TH).data;
    const pts: number[] = [];
    for (let y = 0; y < TH; y += step) {
      for (let x = 0; x < TW; x += step) {
        if (data[(y * TW + x) * 4 + 3] > 128) pts.push((x - TW / 2) / unit, -(y - 55) / unit, 0);
      }
    }
    N = pts.length / 3;
    home = new Float32Array(pts);
    cur = new Float32Array(pts);
    vel = new Float32Array(pts.length);
    if (mesh) { scene.remove(mesh); mesh.dispose(); }
    mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, N));
    mesh.count = N;
    scene.add(mesh);
  };
  sample();
  // the letter shape depends on the web font: re-sample once it has loaded
  let alive = true;
  if (document.fonts && document.fonts.status !== "loaded") {
    document.fonts.ready.then(() => { if (alive) { sample(); wake(); } }).catch(() => {});
  }

  const mouse = new THREE.Vector3(99, 99, 0);
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const onMove = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(plane, mouse)) mouse.set(99, 99, 0);
  };
  const onLeave = () => { mouse.set(99, 99, 0); };
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const one = new THREE.Vector3(1, 1, 1);
  const p = new THREE.Vector3();
  const c = new THREE.Color();

  return {
    resize(w) { camera.position.z = w < 600 ? 22 : 12; },
    update(t) {
      if (!mesh) return;
      const mx = mouse.x;
      const my = mouse.y;
      const mz = mouse.z;
      for (let i = 0; i < N; i++) {
        const j = i * 3;
        let dx = cur[j] - mx;
        let dy = cur[j + 1] - my;
        let dz = cur[j + 2] - mz;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 1.4) {
          const f = ((1.4 - dist) * 0.09) / (dist || 1);
          vel[j] += dx * f;
          vel[j + 1] += dy * f;
          vel[j + 2] += dz * f + (1.4 - dist) * 0.12;
        }
        vel[j] = (vel[j] + (home[j] - cur[j]) * 0.035) * 0.88;
        vel[j + 1] = (vel[j + 1] + (home[j + 1] - cur[j + 1]) * 0.035) * 0.88;
        vel[j + 2] = (vel[j + 2] + (home[j + 2] - cur[j + 2]) * 0.035) * 0.88;
        cur[j] += vel[j];
        cur[j + 1] += vel[j + 1];
        cur[j + 2] += vel[j + 2];
        dx = cur[j] - home[j];
        dy = cur[j + 1] - home[j + 1];
        dz = cur[j + 2] - home[j + 2];
        const away = Math.min(1, Math.sqrt(dx * dx + dy * dy + dz * dz) * 1.2);
        e.set(away * 2 + Math.sin(t + i) * 0.05, away * 2, 0);
        q.setFromEuler(e);
        p.set(cur[j], cur[j + 1], cur[j + 2]);
        mesh.setMatrixAt(i, m4.compose(p, q, one));
        const glint = 0.5 + 0.5 * Math.sin(t * 1.2 - home[j] * 0.6) > 0.97 ? 1 : 0;
        mesh.setColorAt(i, c.set(0x6f6a61).lerp(gold, Math.max(away, glint) * 0.9 + 0.1));
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    },
    dispose() {
      alive = false;
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    },
  };
}
