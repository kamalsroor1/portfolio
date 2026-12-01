import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { clamp01, easeIO, palette, seeded, tag } from "../helpers";

/** #2 Migration: 650 tables fly from a messy Zend heap into an ordered Laravel block as you scroll. */
export function migrateScene({ scene, camera, reduce }: SceneContext): SceneApi {
  const { gold } = palette;
  camera.position.set(0, 1.0, 12);
  camera.lookAt(0, -0.1, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(3, 6, 8);
  scene.add(sun);

  const N = 650;
  const S = 0.15;
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(S, S, S), new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.1 }), N);
  scene.add(mesh);
  const from: THREE.Vector3[] = [];
  const to: THREE.Vector3[] = [];
  const rot: THREE.Quaternion[] = [];
  const delay: number[] = [];
  const rnd = seeded(7);
  const eul = new THREE.Euler();
  for (let i = 0; i < N; i++) {
    // messy heap on the left
    const r = Math.pow(rnd(), 0.6) * 1.9;
    const a = rnd() * Math.PI * 2;
    const h = rnd();
    from.push(new THREE.Vector3(-3.1 + Math.cos(a) * r * 1.05, -1.4 + h * (1.9 - r * 0.7) + rnd() * 0.2, Math.sin(a) * r * 0.7));
    rot.push(new THREE.Quaternion().setFromEuler(eul.set(rnd() * 3, rnd() * 3, rnd() * 3)));
    // ordered block on the right: 13 wide × 10 high × 5 deep
    const x = i % 13;
    const y = Math.floor(i / 13) % 10;
    const z = Math.floor(i / 130);
    to.push(new THREE.Vector3(1.6 + x * 0.2, -1.2 + y * 0.2, -0.4 + z * 0.2));
    delay.push((x / 13) * 0.25 + (y / 10) * 0.35 + rnd() * 0.2);
  }
  const L1 = tag("ZEND FRAMEWORK 1", { color: "#8b867d", px: 32, scale: 105 });
  L1.position.set(-3.1, -2.05, 0);
  scene.add(L1);
  const L2 = tag("LARAVEL", { gold: true, px: 32, scale: 105 });
  L2.position.set(2.8, -2.05, 0);
  scene.add(L2);
  const L3 = tag("650+ tables · 30+ modules · 100% data integrity", { color: "#c9c4bb", px: 28, scale: 120 });
  L3.position.set(0, 2.2, 0);
  scene.add(L3);

  // temporaries, reused every frame
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const identity = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const col = new THREE.Color();
  const old = new THREE.Color(0x6b4a44);
  const one = new THREE.Vector3(1, 1, 1);

  return {
    resize(w) { camera.position.z = w < 520 ? 17 : 12; },
    update(t, pr) {
      // scroll drives the migration
      const P = reduce ? 1 : clamp01((pr - 0.28) / 0.4);
      for (let i = 0; i < N; i++) {
        const k = easeIO(clamp01((P - delay[i] * 0.55) / 0.45));
        p.lerpVectors(from[i], to[i], k);
        p.y += Math.sin(Math.PI * k) * 1.1;
        if (k < 1) p.y += Math.sin(t * 1.5 + i) * 0.015 * (1 - k);
        q.copy(rot[i]).slerp(identity, k);
        mesh.setMatrixAt(i, m4.compose(p, q, one));
        mesh.setColorAt(i, col.copy(old).lerp(gold, k));
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      scene.rotation.y = Math.sin(t * 0.25) * 0.08;
    },
  };
}
