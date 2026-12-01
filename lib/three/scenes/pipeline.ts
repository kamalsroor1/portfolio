import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD, clamp01, tag } from "../helpers";
import { disposeMaterial } from "./dispose";

/** #5 A request's journey Client → Nginx → Laravel → Redis/DB and back; Laravel scales out with scroll. */
export function pipelineScene({ scene, camera, reduce }: SceneContext): SceneApi {
  camera.position.set(0, 1.1, 10.5);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(3, 6, 8);
  scene.add(sun);

  const mat = (col: number) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 });
  const X = { client: -5.6, nginx: -3, lar: 0, redis: 3, db: 5.6 };
  const client = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1, 0.08), mat(0x2a2a2d));
  client.position.set(X.client, 0, 0);
  scene.add(client);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.82), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.35 }));
  screen.position.set(X.client, 0, 0.05);
  scene.add(screen);
  const nginx = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), mat(0x2f2f33));
  nginx.position.x = X.nginx;
  scene.add(nginx);
  const redis = new THREE.Mesh(new THREE.OctahedronGeometry(0.55), mat(0x7a2f2a));
  redis.position.set(X.redis, 0.8, 0);
  scene.add(redis);
  const db = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.9, 32), mat(0x2f2f33));
  db.position.set(X.db, -0.6, 0);
  scene.add(db);
  const repGeo = new THREE.BoxGeometry(0.9, 0.6, 0.6);
  const repMat = mat(GOLD);
  const reps = [0, 1, 2, 3].map(() => {
    const m = new THREE.Mesh(repGeo, repMat);
    m.position.x = X.lar;
    scene.add(m);
    return m;
  });
  ([["Client", X.client, -0.95], ["Nginx", X.nginx, -0.8], ["Redis", X.redis, 0.05], ["Database", X.db, -1.35]] as const).forEach(([n, x, y]) => {
    const l = tag(n, { px: 30, scale: 120 });
    l.position.set(x, y, 0);
    scene.add(l);
  });
  const larTag = tag("Laravel × 1", { gold: true, px: 30, scale: 120 });
  scene.add(larTag);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x3a3836 });
  const newLine = () => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), lineMat);
    scene.add(l);
    return l;
  };
  const edges = reps.map(() => [newLine(), newLine(), newLine()]);
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([client.position, nginx.position]), lineMat));
  const pulseGeo = new THREE.SphereGeometry(0.08, 12, 12);
  const pulseMats = [new THREE.MeshBasicMaterial({ color: GOLD }), new THREE.MeshBasicMaterial({ color: 0xf2efe9 })];
  const pulses = Array.from({ length: 16 }, (_, i) => {
    const m = new THREE.Mesh(pulseGeo, pulseMats[i % 2]);
    scene.add(m);
    return m;
  });

  let shownReps = 1;
  let lastLabel = 1;
  // path buffer reused for every pulse (7 stops, refs only)
  const path: THREE.Vector3[] = new Array(7);
  const along = (out: THREE.Vector3, u: number) => {
    let tot = 0;
    for (let i = 1; i < path.length; i++) tot += path[i].distanceTo(path[i - 1]);
    let d = u * tot;
    for (let i = 1; i < path.length; i++) {
      const L = path[i].distanceTo(path[i - 1]);
      if (d <= L) return out.copy(path[i - 1]).lerp(path[i], L ? d / L : 0);
      d -= L;
    }
    return out.copy(path[path.length - 1]);
  };
  const setLine = (l: THREE.Line, a: THREE.Vector3, b: THREE.Vector3) => {
    const p = l.geometry.attributes.position as THREE.BufferAttribute;
    p.setXYZ(0, a.x, a.y, a.z);
    p.setXYZ(1, b.x, b.y, b.z);
    p.needsUpdate = true;
  };

  return {
    resize(w) { camera.position.z = w < 600 ? 20 : 10.5; },
    update(t, pr) {
      const P = reduce ? 1 : clamp01((pr - 0.3) / 0.4);
      const R = 1 + Math.min(3, Math.floor(P * 4));
      shownReps = reduce ? R : shownReps + (R - shownReps) * 0.08;
      if (R !== lastLabel) {
        lastLabel = R;
        const nt = tag(`Laravel × ${R}`, { gold: true, px: 30, scale: 120 });
        disposeMaterial(larTag.material);
        larTag.material = nt.material;
        larTag.scale.copy(nt.scale);
      }
      reps.forEach((m, k) => {
        const yT = k < R ? (k - (R - 1) / 2) * 0.85 : 0;
        m.position.y = reduce ? yT : m.position.y + (yT - m.position.y) * 0.1;
        const s = clamp01(shownReps - k + 1);
        m.scale.setScalar(Math.max(0.001, s));
        m.visible = s > 0.02;
        const [a, b, c] = edges[k];
        a.visible = b.visible = c.visible = m.visible;
        setLine(a, nginx.position, m.position);
        setLine(b, m.position, redis.position);
        setLine(c, m.position, db.position);
      });
      larTag.position.set(X.lar, -((R - 1) / 2) * 0.85 - 0.75, 0);
      const active = 4 + Math.round(P * 12);
      pulses.forEach((m, i) => {
        m.visible = i < active;
        if (!m.visible) return;
        const rep = reps[i % R].position;
        const hit = i % 3 !== 0; // two of three reads are cache hits
        path[0] = client.position; path[1] = nginx.position; path[2] = rep;
        path[3] = hit ? redis.position : db.position;
        path[4] = rep; path[5] = nginx.position; path[6] = client.position;
        along(m.position, (t * (0.22 + P * 0.12) + i / active) % 1);
      });
      redis.rotation.y = t * 0.8;
      nginx.rotation.y = Math.sin(t * 0.5) * 0.3;
      scene.rotation.y = Math.sin(t * 0.2) * 0.06;
    },
  };
}
