import * as THREE from "three";
import type { SceneApi, SceneContext } from "../engine";
import { clamp01, easeIO, fonts, tag } from "../helpers";
import { disposeMaterial } from "./dispose";

const PROD = [0xe8b04b, 0xc9c4bb, 0x8b5e3c, 0xe8b04b, 0x6f6a61, 0xb3833a];
const PRICE = [45, 30, 85, 45, 20, 65];

/** #6 Ibraa POS: each product is scanned → stock goes down, the till goes up, the receipt prints. */
export function posScene({ scene, camera, reduce }: SceneContext): SceneApi {
  camera.position.set(1.2, 2.0, 5.6);
  camera.lookAt(-0.1, 0.55, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5);
  sun.position.set(2, 6, 5);
  scene.add(sun);

  const mat = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 });
  const dark = mat(0x2a2a2d);
  const counter = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 1.6), mat(0x1c1c1e));
  counter.position.set(0.6, -0.06, 0);
  scene.add(counter);
  const shelf = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5, 1.7, 0.7)), new THREE.LineBasicMaterial({ color: 0x4a4740 }));
  shelf.position.set(-2.6, 0.85, -0.2);
  scene.add(shelf);
  const slots = PROD.map((_, i) => new THREE.Vector3(-3.05 + (i % 3) * 0.45, 0.32 + Math.floor(i / 3) * 0.78, -0.2));
  const itemGeo = new THREE.BoxGeometry(0.34, 0.44, 0.3);
  const items = PROD.map((c, i) => {
    const m = new THREE.Mesh(itemGeo, mat(c));
    m.position.copy(slots[i]);
    scene.add(m);
    return m;
  });
  const scanAt = new THREE.Vector3(-0.5, 0.45, 0.2);
  const scanner = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.5), dark);
  scanner.position.set(-0.5, 0.07, 0.2);
  scene.add(scanner);
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.9),
    new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0, side: THREE.DoubleSide }),
  );
  beam.position.set(-0.5, 0.55, 0.2);
  scene.add(beam);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 0.8), dark);
  base.position.set(1.2, 0.17, 0);
  scene.add(base);

  const sc = document.createElement("canvas");
  sc.width = 512;
  sc.height = 300;
  const sx = sc.getContext("2d");
  const stex = new THREE.CanvasTexture(sc);
  stex.colorSpace = THREE.SRGBColorSpace;
  const screenM = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.74), new THREE.MeshBasicMaterial({ map: stex }));
  screenM.position.set(1.2, 0.9, -0.05);
  screenM.rotation.x = -0.25;
  scene.add(screenM);
  const printer = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.3, 0.5), dark);
  printer.position.set(2.35, 0.15, 0.1);
  scene.add(printer);
  const receipt = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 1), new THREE.MeshBasicMaterial({ color: 0xf2efe9, side: THREE.DoubleSide }));
  receipt.position.set(2.35, 0.3, 0.1);
  scene.add(receipt);
  const stockTag = tag("STOCK 6", { gold: true, px: 30, scale: 140 });
  stockTag.position.set(-2.6, 1.95, -0.2);
  scene.add(stockTag);

  const { mono, sans } = fonts();
  let shown = -1;
  const draw = (n: number) => {
    if (sx) {
      const total = PRICE.slice(0, n).reduce((a, b) => a + b, 0);
      sx.fillStyle = "#111112";
      sx.fillRect(0, 0, 512, 300);
      sx.fillStyle = "#8b867d";
      sx.font = `500 30px ${mono}`;
      sx.fillText(`ITEMS  ${n}`, 28, 60);
      sx.fillStyle = "#E8B04B";
      sx.font = `700 72px ${sans}`;
      sx.fillText(`EGP ${total}.00`, 28, 170);
      sx.fillStyle = "#4ade80";
      sx.font = `500 26px ${mono}`;
      sx.fillText(n ? "stock updated · shift till +" + PRICE[n - 1] : "ready", 28, 250);
      stex.needsUpdate = true;
    }
    const nt = tag(`STOCK ${6 - n}`, { gold: true, px: 30, scale: 140 });
    disposeMaterial(stockTag.material);
    stockTag.material = nt.material;
  };

  const T = 1.9;
  return {
    update(t) {
      // reduced motion: hold the moment the 6th item is scanned and the receipt is fully printed
      const cycle = reduce ? T * 5.999 : t % (T * 7);
      const idx = Math.floor(cycle / T);
      const k = (cycle % T) / T;
      const scanned = Math.min(6, idx + (k > 0.55 ? 1 : 0));
      if (scanned !== shown) { shown = scanned; draw(scanned); }
      items.forEach((m, i) => {
        if (i < idx || idx === 6) {
          m.visible = idx === 6 ? k > 0.5 : false;
          if (idx === 6) { m.position.copy(slots[i]); m.scale.setScalar(1); }
          return;
        }
        m.visible = true;
        if (i > idx) { m.position.copy(slots[i]); m.scale.setScalar(1); return; }
        const fly = easeIO(clamp01(k / 0.45));
        const sink = clamp01((k - 0.6) / 0.3);
        m.position.lerpVectors(slots[i], scanAt, fly);
        m.position.y += Math.sin(Math.PI * fly) * 0.8;
        m.scale.setScalar(1 - sink);
        m.visible = sink < 1;
      });
      beam.material.opacity = idx < 6 && k > 0.45 && k < 0.62 ? 0.55 : 0;
      const printLen = idx === 6 ? clamp01(1 - k * 2) : clamp01((idx + clamp01((k - 0.6) / 0.4)) / 6);
      receipt.scale.y = Math.max(0.001, printLen);
      receipt.position.y = 0.3 + printLen * 0.5;
    },
  };
}
