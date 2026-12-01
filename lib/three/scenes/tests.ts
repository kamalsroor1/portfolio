import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD, seeded } from "../helpers";

const TOTAL = 1600;
const HALF_FOV = (15 * Math.PI) / 180; // fov 30

/** #7 1,600 endpoints: a test run sweeps left → right turning dots green; drives the counter. */
export function testsScene({ scene, camera, reduce, mobile }: SceneContext): SceneApi {
  camera.position.set(0, 0, 5);
  // phones get 960 dots spread over the same area; the counter still reads 1,600
  const COLS = mobile ? 60 : 80;
  const ROWS = mobile ? 16 : 20;
  const N = COLS * ROWS;
  const sp = 7.2 / COLS; // 0.09 on desktop
  const pos = new Float32Array(N * 3);
  const colr = new Float32Array(N * 3);
  const xs = new Float32Array(N); // column position + jitter, precomputed
  const rnd = seeded(5);
  for (let i = 0; i < N; i++) {
    const x = i % COLS;
    const y = Math.floor(i / COLS);
    pos[i * 3] = (x - COLS / 2) * sp;
    pos[i * 3 + 1] = (y - ROWS / 2) * sp;
    xs[i] = x / COLS + rnd() * 0.08;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const colorAttr = new THREE.BufferAttribute(colr, 3);
  g.setAttribute("color", colorAttr);
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: sp * (0.075 / 0.09), vertexColors: true })));
  const green = new THREE.Color(0x4ade80);
  const grey = new THREE.Color(0x3a3a3e);
  const run = new THREE.Color(GOLD);
  let last = -1;

  return {
    resize(w, h) {
      const aspect = w / h;
      camera.position.z = Math.max(2.4 / (2 * Math.tan(HALF_FOV)), 7.6 / aspect / (2 * Math.tan(HALF_FOV)));
    },
    update(t) {
      const front = reduce ? 2 : (t * 0.32) % 1.5; // sweep, hold green, restart
      let pass = 0;
      for (let i = 0; i < N; i++) {
        const x = xs[i];
        const c = x < front - 0.06 ? green : x < front ? run : grey;
        if (c === green) pass++;
        colr[i * 3] = c.r;
        colr[i * 3 + 1] = c.g;
        colr[i * 3 + 2] = c.b;
      }
      colorAttr.needsUpdate = true;
      const shownN = Math.min(TOTAL, Math.round((pass * TOTAL) / N / 10) * 10);
      if (shownN !== last) {
        last = shownN;
        const out = document.querySelector("[data-tests-count]");
        if (out) out.textContent = shownN.toLocaleString("en");
      }
    },
  };
}
