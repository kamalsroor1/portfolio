import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD, clamp01, easeIO, palette } from "../helpers";
import { ragBus } from "../../chat/ragBus";

const IDLE = "140 chunks indexed · CV, case studies, articles";

/** #4 RAG inside the chat: the question flies into the chunk cloud and links to its nearest 3 chunks. */
export function ragScene({ scene, camera, reduce, wake }: SceneContext): SceneApi {
  const { gold, dim } = palette;
  camera.position.set(0, 0, 5.2);

  const N = 140;
  const pts: THREE.Vector3[] = [];
  const colors = new Float32Array(N * 3);
  let seed = 3;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) pts.push(new THREE.Vector3((rnd() - 0.5) * 5.2, (rnd() - 0.5) * 1.3, (rnd() - 0.5) * 1.6));
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  const colorAttr = new THREE.BufferAttribute(colors, 3);
  g.setAttribute("color", colorAttr);
  const cloud = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.09, vertexColors: true }));
  scene.add(cloud);
  const query = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfff1d0 }));
  scene.add(query);
  const links = [0, 1, 2].map(() => {
    const l = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
      new THREE.LineBasicMaterial({ color: GOLD, transparent: true }),
    );
    scene.add(l);
    return l;
  });

  let t0 = -99;
  let pending = false; // a question arrived; stamp t0 on the next frame (engine time)
  let hits: number[] = [];
  let found = true;
  const target = new THREE.Vector3();
  const start = new THREE.Vector3(-3.2, 0, 0);
  const base = new THREE.Color(0x55524c);
  const c3 = new THREE.Color();
  const p = new THREE.Vector3();
  const m = new THREE.Vector3();
  const cap = () => document.querySelector<HTMLElement>("[data-rag-cap]");
  let lastCap = "";

  const offFire = ragBus.onFire((q, ok) => {
    let h = 0;
    for (const ch of q) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    seed = (h % 2147483646) + 1;
    target.set((rnd() - 0.5) * 4, (rnd() - 0.5) * 1, (rnd() - 0.5) * 1.2);
    hits = pts
      .map((v, i) => [v.distanceTo(target), i] as const)
      .sort((a, b) => a[0] - b[0])
      .slice(0, 3)
      .map((x) => x[1]);
    found = ok;
    pending = true;
    wake();
  });
  const offOpen = ragBus.onOpen((open) => { if (open) wake(); });

  return {
    active: () => ragBus.open,
    update(t) {
      if (pending) { pending = false; t0 = t; }
      // reduced motion: one static frame showing the result (links drawn, chunks lit)
      const e = reduce ? (hits.length ? 1.2 : 99) : t - t0;
      cloud.rotation.y = reduce ? 0 : Math.sin(t * 0.3) * 0.25;
      cloud.updateMatrixWorld();
      const fly = clamp01(e / 0.6);
      const link = clamp01((e - 0.6) / 0.5);
      const fade = clamp01((e - 3.2) / 1.2);
      const live = e > 0.6 && e < 4.4;
      query.visible = e < 4.4;
      query.position.copy(start).lerp(target, easeIO(fly));
      for (let i = 0; i < N; i++) {
        const on = found && live && hits.includes(i);
        if (on) c3.copy(gold).lerp(dim, fade);
        else c3.copy(base);
        colors[i * 3] = c3.r;
        colors[i * 3 + 1] = c3.g;
        colors[i * 3 + 2] = c3.b;
      }
      colorAttr.needsUpdate = true;
      links.forEach((l, k) => {
        l.visible = found && live;
        if (!l.visible) return;
        p.copy(pts[hits[k]]).applyMatrix4(cloud.matrixWorld);
        const a = l.geometry.attributes.position as THREE.BufferAttribute;
        a.setXYZ(0, target.x, target.y, target.z);
        m.copy(target).lerp(p, link);
        a.setXYZ(1, m.x, m.y, m.z);
        a.needsUpdate = true;
        l.material.opacity = 1 - fade;
      });
      const text = e < 0.6
        ? "embedding the question…"
        : e < 4.4
          ? found ? "top 3 of 140 chunks → answer with source" : "no chunk is close enough → refuse to guess"
          : IDLE;
      if (text !== lastCap) {
        const el = cap();
        if (el) { el.textContent = text; lastCap = text; }
      }
    },
    dispose() {
      offFire();
      offOpen();
    },
  };
}
