import * as THREE from "three";

export const GOLD = 0xe8b04b;
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const easeIO = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

/** Deterministic PRNG (Park–Miller) so scenes look the same on every load. */
export function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Real font-family strings from next/font CSS variables (canvas text can't use the variable itself). */
export function fonts() {
  const cs = getComputedStyle(document.documentElement);
  const pick = (v: string, fb: string) => cs.getPropertyValue(v).trim() || fb;
  return {
    sans: pick("--font-inter", "Inter, system-ui, sans-serif"),
    mono: pick("--font-jetbrains", "'JetBrains Mono', ui-monospace, monospace"),
  };
}

export const palette = {
  dim: new THREE.Color(0x3a3836),
  gold: new THREE.Color(GOLD),
  ink: new THREE.Color(0xf2efe9),
};

interface TagOpts {
  color?: string;
  gold?: boolean;
  px?: number;
  scale?: number;
  left?: boolean;
}

/** Plain mono text sprite. */
export function tag(text: string, { color = "#c9c4bb", gold = false, px = 40, scale = 300, left = false }: TagOpts = {}) {
  const c = document.createElement("canvas");
  const x = c.getContext("2d")!;
  const f = `600 ${px}px ${fonts().mono}`;
  x.font = f;
  const w = Math.ceil(x.measureText(text).width) + 8;
  c.width = w;
  c.height = px + 16;
  x.font = f;
  x.fillStyle = gold ? "#E8B04B" : color;
  x.textBaseline = "middle";
  x.fillText(text, 4, c.height / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(w / scale, c.height / scale, 1);
  if (left) sp.center.set(0, 0.5);
  return sp;
}

/** Pill label (rounded box + text), used by the integrations graph. */
export function pill(text: string, color = "#c9c4bb", bold = false) {
  const c = document.createElement("canvas");
  const x = c.getContext("2d")!;
  const f = `${bold ? 700 : 500} 44px ${fonts().sans}`;
  x.font = f;
  const w = Math.ceil(x.measureText(text).width) + 40;
  c.width = w;
  c.height = 72;
  x.font = f;
  x.fillStyle = "rgba(18,18,19,.85)";
  x.strokeStyle = bold ? "#E8B04B" : "#2c2c2f";
  x.lineWidth = 3;
  x.beginPath();
  x.roundRect(2, 2, w - 4, 68, 34);
  x.fill();
  x.stroke();
  x.fillStyle = color;
  x.textBaseline = "middle";
  x.fillText(text, 20, 38);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(w / 260, 72 / 260, 1);
  return sp;
}
