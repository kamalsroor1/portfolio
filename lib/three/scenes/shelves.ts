import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { GOLD, clamp01 } from "../helpers";

/** #3 Story: warehouse shelves light up box by box as the years pass; drives the timeline highlight. */
export function shelvesScene({ scene, camera, reduce }: SceneContext): SceneApi {
  camera.position.set(4.2, 2.6, 8.5);
  camera.lookAt(0, 0.7, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5);
  sun.position.set(4, 8, 6);
  scene.add(sun);

  const frameMat = new THREE.LineBasicMaterial({ color: 0x4a4740 });
  const rackGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6, 2.4, 0.9));
  const shelfGeo = new THREE.BoxGeometry(2.6, 0.04, 0.9);
  const shelfMat = new THREE.MeshStandardMaterial({ color: 0x232325 });
  // three box heights only → three shared geometries; one material per box (each lights up on its own)
  const boxGeos = new Map<number, THREE.BoxGeometry>();
  const boxes: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>[] = [];
  [-1.5, 1.5].forEach((rx) => {
    const rack = new THREE.LineSegments(rackGeo, frameMat);
    rack.position.set(rx, 1.2, 0);
    scene.add(rack);
    [0, 0.8, 1.6].forEach((sy) => {
      const shelf = new THREE.Mesh(shelfGeo, shelfMat);
      shelf.position.set(rx, sy, 0);
      scene.add(shelf);
      for (let k = 0; k < 5; k++) {
        const h = 0.32 + ((k * 7 + sy * 10) % 3) * 0.08;
        const key = Math.round(h * 1000);
        let geo = boxGeos.get(key);
        if (!geo) { geo = new THREE.BoxGeometry(0.4, h, 0.55); boxGeos.set(key, geo); }
        const b = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x2e2c29, roughness: 0.8 }));
        b.position.set(rx - 1.04 + k * 0.52, sy + 0.02 + h / 2, 0);
        scene.add(b);
        boxes.push(b);
      }
    });
  });
  boxes.sort((a, b) => a.position.y - b.position.y || a.position.x - b.position.x);

  const lis = Array.from(document.querySelectorAll<HTMLLIElement>("[data-timeline] li"));
  let lastLit = -1;
  let lastStep = -2;

  return {
    update(t, pr) {
      const P = reduce ? 1 : clamp01((pr - 0.15) / 0.55);
      const lit = Math.round(P * boxes.length);
      if (lit !== lastLit) {
        lastLit = lit;
        boxes.forEach((b, i) => {
          const on = i < lit;
          b.material.color.set(on ? GOLD : 0x2e2c29);
          b.material.emissive.set(on ? 0x3a2a08 : 0x000000);
          b.scale.setScalar(on && i === lit - 1 ? 1.08 : 1);
        });
      }
      const step = Math.min(lis.length - 1, Math.floor(P * lis.length));
      if (step !== lastStep) {
        lastStep = step;
        lis.forEach((li, i) => li.classList.toggle("on", i <= step));
      }
      camera.position.x = 4.2 + Math.sin(t * 0.3) * 0.6;
      camera.lookAt(0, 0.7, 0);
    },
  };
}
