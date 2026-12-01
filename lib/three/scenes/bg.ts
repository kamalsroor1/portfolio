import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD, seeded } from "../helpers";

type Shape = "scatter" | "cube" | "pipeline" | "rings" | "shelves" | "helix" | "sphere";

/** Section → shape, checked in this order against the viewport middle. */
const MAP: [string, Shape][] = [
  ["#top", "scatter"], ["#work", "cube"], ["#clients", "scatter"], ["#how", "pipeline"], ["#integrations", "rings"],
  ["#story", "shelves"], ["#experience", "helix"], ["#writing", "scatter"], ["#contact", "sphere"],
];

/** #9 Background (desktop only): one cloud of gold points that morphs into a shape per section. */
export function bgScene({ scene, camera }: SceneContext): SceneApi {
  camera.position.set(0, 0, 14);
  const N = 1400;
  const rnd = seeded(11);
  type V = [number, number, number];
  // insertion order matters: shapes consume the PRNG in the mockup's order
  const SH: Record<Shape, (i: number) => V> = {
    scatter: () => [(rnd() - 0.5) * 26, (rnd() - 0.5) * 15, (rnd() - 0.5) * 8 - 3],
    cube: (i) => [((i % 14) - 6.5) * 0.38 + 7, ((Math.floor(i / 14) % 10) - 4.5) * 0.38, (Math.floor(i / 140) - 5) * 0.38],
    pipeline: (i) => {
      const k = i % 5;
      return [-8 + k * 4 + (rnd() - 0.5) * 1.1, (rnd() - 0.5) * 1.1 - 3.5, (rnd() - 0.5) * 1.1];
    },
    rings: (i) => {
      const a = rnd() * Math.PI * 2;
      const rr = i % 3 === 0 ? rnd() * 0.6 : i % 3 === 1 ? 4 : 6;
      return [Math.cos(a) * rr * 1.5 + 6, (rnd() - 0.5) * 0.3 - 3, Math.sin(a) * rr - 2];
    },
    shelves: (i) => {
      const rack = i % 2;
      const lvl = Math.floor(i / 2) % 4;
      const k = Math.floor(i / 8) % 22;
      return [-10 + rack * 4.5 + k * 0.17, -4 + lvl * 1.4 + rnd() * 0.4, (rnd() - 0.5) * 1.2];
    },
    helix: (i) => {
      const a = i * 0.09;
      return [Math.cos(a) * 2.2 + 8, (i / N) * 14 - 7, Math.sin(a) * 2.2 - 2];
    },
    sphere: (i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const rr = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [Math.cos(a) * rr * 4 + 7, y * 4, Math.sin(a) * rr * 4 - 3];
    },
  };
  const TARGET = {} as Record<Shape, Float32Array>;
  (Object.keys(SH) as Shape[]).forEach((k) => {
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) arr.set(SH[k](i), i * 3);
    TARGET[k] = arr;
  });

  const pos = new Float32Array(TARGET.scatter);
  const g = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(pos, 3);
  g.setAttribute("position", posAttr);
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: GOLD, size: 0.06, transparent: true, opacity: 0.55 }));
  scene.add(pts);

  // section elements, looked up lazily (React may render some after the scene mounts)
  const els: (Element | null)[] = MAP.map(() => null);
  let lookups = 0;
  const pick = (): Shape => {
    if (lookups++ % 60 === 0) MAP.forEach(([sel], i) => { if (!els[i]?.isConnected) els[i] = document.querySelector(sel); });
    const mid = innerHeight * 0.5;
    for (let i = 0; i < MAP.length; i++) {
      const el = els[i];
      if (!el) continue;
      const b = el.getBoundingClientRect();
      if (b.top < mid && b.bottom > mid) return MAP[i][1];
    }
    return "scatter";
  };

  return {
    update(t) {
      const T = TARGET[pick()];
      for (let j = 0; j < N * 3; j++) pos[j] += (T[j] - pos[j]) * 0.035;
      posAttr.needsUpdate = true;
      pts.rotation.y = Math.sin(t * 0.1) * 0.15;
    },
  };
}
