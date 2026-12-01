import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD, clamp01, easeIO, palette, tag } from "../helpers";

const NAMES = ["01 · LISTEN", "02 · TRANSCRIBE", "03 · DRAFT", "04 · ACT"];
const SUBS = ["doctor–patient video call", "realtime speech-to-text", "structured medical report", "tool calls → clinic system"];

/** #1 clinic agent: listen → transcribe → draft → act, looping every 9 s. */
export function agentScene({ scene, camera, reduce }: SceneContext): SceneApi {
  const { dim, gold, ink } = palette;
  camera.position.set(0, 0, 10.6);
  const root = new THREE.Group();
  root.position.y = 0.12;
  scene.add(root);
  const Y = [2.35, 0.8, -0.75, -2.3];
  NAMES.forEach((n, i) => {
    const a = tag(n, { gold: true, px: 34, scale: 190, left: true });
    a.position.set(-1.75, Y[i] + 0.68, 0);
    root.add(a);
    const b = tag(SUBS[i], { px: 30, scale: 210, left: true });
    b.position.set(-1.75, Y[i] + 0.36, 0);
    root.add(b);
  });

  // spine + travelling packet
  const spine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.05, Y[0] + 0.3, 0), new THREE.Vector3(-2.05, Y[3] - 0.3, 0)]),
    new THREE.LineDashedMaterial({ color: 0x3a3836, dashSize: 0.08, gapSize: 0.08 }),
  );
  spine.computeLineDistances();
  root.add(spine);
  const nodeGeo = new THREE.CircleGeometry(0.09, 24);
  const nodes = Y.map((y) => {
    const m = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: dim.clone() }));
    m.position.set(-2.05, y, 0);
    root.add(m);
    return m;
  });
  const packet = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfff1d0 }));
  root.add(packet);

  // stage 1: waveform (all bars share one colour state, so one material)
  const barGeo = new THREE.BoxGeometry(0.055, 1, 0.055);
  const barMat = new THREE.MeshBasicMaterial({ color: dim.clone() });
  const bars: THREE.Mesh[] = [];
  for (let i = 0; i < 34; i++) {
    const m = new THREE.Mesh(barGeo, barMat);
    m.position.set(-1.6 + i * 0.1, Y[0] - 0.12, 0);
    root.add(m);
    bars.push(m);
  }

  // stage 2: words being typed
  const words: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];
  let wx = -1.6;
  let wy = Y[1] + 0.02;
  for (let i = 0; i < 24; i++) {
    const w = 0.14 + ((i * 37) % 10) / 22;
    if (wx + w > 1.75) { wx = -1.6; wy -= 0.2; }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.085), new THREE.MeshBasicMaterial({ color: ink.clone(), transparent: true, opacity: 0 }));
    m.position.set(wx + w / 2, wy, 0);
    root.add(m);
    words.push(m);
    wx += w + 0.07;
  }

  // stage 3: report document
  const doc = new THREE.Group();
  doc.position.set(0.05, Y[2] - 0.25, 0);
  root.add(doc);
  doc.add(new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.95), new THREE.MeshBasicMaterial({ color: 0x18181a })));
  const head = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.1), new THREE.MeshBasicMaterial({ color: GOLD }));
  head.position.set(-1.15, 0.3, 0.01);
  doc.add(head);
  const lineGeo = new THREE.PlaneGeometry(3, 0.06);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0x8b867d });
  const lines = [0, 1, 2].map((j) => {
    const m = new THREE.Mesh(lineGeo, lineMat);
    m.position.set(0, 0.08 - j * 0.18, 0.01);
    doc.add(m);
    return m;
  });

  // stage 4: clinic system (database stack)
  const dbGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.2, 40, 1, true);
  const db = [0, 1, 2].map((k) => {
    const m = new THREE.Mesh(dbGeo, new THREE.MeshBasicMaterial({ color: dim.clone(), wireframe: true }));
    m.position.set(-0.6, Y[3] - 0.45 + k * 0.26, 0);
    m.rotation.x = 0.35;
    root.add(m);
    return m;
  });
  const check = tag("✓ saved to record", { gold: true, px: 30, scale: 220 });
  check.position.set(0.95, Y[3] - 0.2, 0);
  root.add(check);

  return {
    resize(w) { camera.position.z = w < 420 ? 12 : 10; },
    update(t) {
      const T = 9;
      // reduced motion: hold the finished state (all four stages done, record saved)
      const c = reduce ? 4.2 : ((t % T) / T) * 5; // 4 stages + a short rest
      const a = (i: number) => clamp01(c - i);
      nodes.forEach((n, i) => n.material.color.copy(c > i ? gold : dim));
      const live = c < 1.25;
      barMat.color.copy(live ? gold : dim);
      for (let i = 0; i < bars.length; i++) {
        bars[i].scale.y = live ? 0.12 + Math.abs(Math.sin(t * 7 + i * 0.55) * Math.sin(t * 2.3 + i * 0.2)) * 0.75 : 0.08;
      }
      const n = Math.floor(a(1) * words.length);
      words.forEach((w, i) => { w.material.opacity = i < n ? 0.85 : 0; });
      lines.forEach((l, j) => {
        const k = clamp01(a(2) * 3 - j);
        l.scale.x = Math.max(0.001, k);
        l.position.x = -1.5 * (1 - k);
      });
      head.visible = c > 2;
      const done = c > 3.6;
      db.forEach((m, k) => {
        m.material.color.copy(c > 3 + k * 0.2 ? gold : dim);
        m.rotation.y = t * 0.6;
      });
      check.material.opacity = done ? clamp01((c - 3.6) * 3) : 0;
      // packet hops down the spine between stages
      const seg = Math.floor(c);
      const f = c - seg;
      packet.visible = seg < 3 && f > 0.7;
      if (packet.visible) packet.position.set(-2.05, Y[seg] + (Y[seg + 1] - Y[seg]) * easeIO((f - 0.7) / 0.3), 0.02);
    },
  };
}
