import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD, pill } from "../helpers";

const NODES: [string, string][] = [
  ["Al Rajhi Bank", "KSA"], ["Riyad Bank", "KSA"], ["Moyasar", "KSA"], ["Tamara", "KSA"], ["Tabby", "KSA"], ["Tap", "KSA"],
  ["Paymob", "EG"], ["Fawry", "EG"], ["Stripe 3DS", "G"], ["PayPal", "G"], ["ETA e-invoice", "EG"],
  ["Gov APIs", "KSA"], ["WhatsApp / Meta", "G"], ["Aramex", "G"], ["SMS", "G"], ["OpenAI", "G"],
];

/** Integrations graph: one core system, everything it talks to. Pulses travel in / out on each link. */
export function graphScene({ scene, camera, canvas }: SceneContext): SceneApi {
  const place = (w: number) => {
    const far = w < 600 ? 1.75 : 1;
    camera.position.set(0, 5.0 * far, 7.1 * far);
    camera.lookAt(0, -0.1, 0);
  };
  place(canvas.getBoundingClientRect().width || 1000);

  const hub = new THREE.Group();
  scene.add(hub);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), new THREE.MeshBasicMaterial({ color: GOLD, wireframe: true }));
  scene.add(core);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 24), new THREE.MeshBasicMaterial({ color: GOLD })));
  const coreLabel = pill("Your business system", "#f2efe9", true);
  coreLabel.position.set(0, 0.75, 0);
  scene.add(coreLabel);

  // shared geometries / materials for the repeated parts
  const dotGeo = new THREE.SphereGeometry(0.06, 16, 16);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xf2efe9 });
  const pulseGeo = new THREE.SphereGeometry(0.045, 10, 10);
  const pulseMat = new THREE.MeshBasicMaterial({ color: GOLD });
  const linkMat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.18 });

  const links: { p: THREE.Vector3; pulse: THREE.Mesh; speed: number; phase: number; out: boolean }[] = [];
  NODES.forEach(([name], i) => {
    const ring = i % 2 ? 3.3 : 2.4;
    const a = (i / NODES.length) * Math.PI * 2 + (i % 2) * 0.2;
    const y = ((i % 3) - 1) * 0.25;
    const p = new THREE.Vector3(Math.cos(a) * ring * 1.55, y, Math.sin(a) * ring);
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.copy(p);
    hub.add(dot);
    const l = pill(name);
    l.position.set(p.x, p.y + 0.3, p.z);
    hub.add(l);
    hub.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), p]), linkMat));
    const pulse = new THREE.Mesh(pulseGeo, pulseMat);
    hub.add(pulse);
    links.push({ p, pulse, speed: 0.35 + (i % 5) * 0.08, phase: i * 0.61, out: i % 2 === 0 });
  });

  // orbit rings
  const ringMat = new THREE.LineBasicMaterial({ color: 0x2c2c2f });
  [2.4, 3.3].forEach((r) => {
    const pts = new THREE.EllipseCurve(0, 0, r * 1.55, r).getPoints(128).map((v) => new THREE.Vector3(v.x, 0, v.y));
    hub.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat));
  });

  let mx = 0;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5;
  };
  const onLeave = () => { mx = 0; };
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);

  return {
    resize(w) { place(w); },
    update(t) {
      hub.rotation.y = Math.sin(t * 0.15) * 0.12 + mx * 0.4; // gentle sway keeps labels readable
      core.rotation.y = -t * 0.4;
      core.rotation.x = t * 0.2;
      for (const L of links) {
        let k = (t * L.speed + L.phase) % 1.4;
        L.pulse.visible = k < 1;
        k = Math.min(k, 1);
        L.pulse.position.copy(L.p).multiplyScalar(L.out ? k : 1 - k);
      }
    },
    dispose() {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    },
  };
}
