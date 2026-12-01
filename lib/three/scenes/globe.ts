import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD } from "../helpers";

/** Hero globe: land dots, Cairo → KSA / UAE / Qatar arcs. Mouse parallax + turns as you scroll. */
export function globeScene({ scene, camera, mobile }: SceneContext): SceneApi {
  const R = 1;
  camera.position.set(0, 0, 4.1);
  const globe = new THREE.Group();
  scene.add(globe);

  const toVec = (lat: number, lon: number, r = R) => {
    const phi = ((90 - lat) * Math.PI) / 180;
    const th = ((lon + 180) * Math.PI) / 180;
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
  };

  // dark core so back-side dots are hidden
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 48, 48), new THREE.MeshBasicMaterial({ color: 0x0b0b0c })));

  const dots = new THREE.BufferGeometry();
  const dotMat = new THREE.PointsMaterial({ size: mobile ? 0.016 : 0.011, vertexColors: true, transparent: true, opacity: 0.9 });
  globe.add(new THREE.Points(dots, dotMat));

  const fillDots = (isLand: (lat: number, lon: number) => boolean) => {
    const N = mobile ? 7000 : 16000;
    const pos: number[] = [];
    const col: number[] = [];
    const me = new THREE.Color(GOLD);
    const base = new THREE.Color(0x6f6a61);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = ((i * 137.50776) % 360) - 180;
      if (!isLand(lat, lon)) continue;
      const v = toVec(lat, lon, R * 1.002);
      pos.push(v.x, v.y, v.z);
      const near = lat > 12 && lat < 36 && lon > 25 && lon < 60; // Egypt + Gulf glow warmer
      const c = near ? me.clone().lerp(base, 0.35) : base;
      col.push(c.r, c.g, c.b);
    }
    dots.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    dots.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  };
  fillDots(() => true);

  // land/ocean mask, self-hosted (3 KB); ocean is white
  const img = new Image();
  img.src = "/images/land-mask.png";
  img.decode().then(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d")!;
    ctx.drawImage(img, 0, 0, 512, 256);
    const d = ctx.getImageData(0, 0, 512, 256).data;
    fillDots((lat, lon) => {
      const x = Math.floor(((lon + 180) / 360) * 511);
      const y = Math.floor(((90 - lat) / 180) * 255);
      return d[(y * 512 + x) * 4] < 100;
    });
  }).catch(() => { /* keep the plain dotted sphere */ });

  const HOME: [number, number] = [30.04, 31.24];
  const TARGETS: [number, number][] = [[24.71, 46.68], [21.49, 39.19], [25.2, 55.27], [25.29, 51.53], [26.42, 50.09]];
  const arcs: { curve: THREE.QuadraticBezierCurve3; trail: THREE.Line; head: THREE.Mesh; offset: number }[] = [];
  const rings: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>[] = [];
  const city = (lat: number, lon: number, size: number) => {
    const v = toVec(lat, lon, R * 1.004);
    const m = new THREE.Mesh(new THREE.CircleGeometry(size, 24), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true }));
    m.position.copy(v);
    m.lookAt(v.clone().multiplyScalar(2));
    globe.add(m);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(size * 1.6, size * 2.0, 32),
      new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.5, side: THREE.DoubleSide }),
    );
    ring.position.copy(v);
    ring.lookAt(v.clone().multiplyScalar(2));
    globe.add(ring);
    rings.push(ring);
  };
  city(...HOME, 0.016);
  TARGETS.forEach((t, i) => {
    city(...t, 0.01);
    const a = toVec(...HOME);
    const b = toVec(...t);
    const mid = a.clone().add(b).normalize().multiplyScalar(R + a.distanceTo(b) * 0.55);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(80));
    globe.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.22 })));
    const trail = new THREE.Line(g.clone(), new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.95 }));
    globe.add(trail);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff1d0 }));
    globe.add(head);
    arcs.push({ curve, trail, head, offset: i * 0.37 });
  });

  // face the Middle East, pushed to the left limb beside the photo, tilted a little
  const focus = toVec(27, 44);
  globe.rotation.order = "XYZ";
  const baseY = Math.atan2(-focus.x, focus.z) - 0.62;
  globe.rotation.y = baseY;
  globe.rotation.x = 0.3;

  let mx = 0, my = 0, sx = 0, sy = 0;
  const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  if (!mobile) addEventListener("pointermove", onMove, { passive: true });

  return {
    update(t) {
      const intro = Math.max(0, 1 - t / 2.2);
      const ease = intro * intro * intro;
      sx += (mx - sx) * 0.05;
      sy += (my - sy) * 0.05;
      const scroll = Math.min(scrollY / 700, 1);
      globe.rotation.y = baseY + Math.sin(t * 0.12) * 0.12 + sx * 0.35 - ease * 2.4 + scroll * 0.9;
      globe.rotation.x = 0.3 + sy * 0.18 + scroll * 0.15;
      globe.scale.setScalar(1 - ease * 0.25);
      arcs.forEach(({ curve, trail, head, offset }) => {
        const p = (t * 0.28 + offset) % 1.6; // travel, then rest
        const k = Math.min(p, 1);
        const from = Math.max(0, k - 0.35);
        trail.geometry.setDrawRange(Math.floor(from * 80), Math.max(2, Math.floor((k - from) * 80)));
        head.position.copy(curve.getPoint(k));
        head.visible = p < 1;
      });
      rings.forEach((r, i) => {
        const s = 1 + ((t * 0.6 + i * 0.2) % 1) * 1.2;
        r.scale.setScalar(s);
        r.material.opacity = 0.55 * (1 - (s - 1) / 1.2);
      });
    },
    dispose() { removeEventListener("pointermove", onMove); },
  };
}
