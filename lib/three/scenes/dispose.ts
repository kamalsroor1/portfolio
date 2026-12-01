import * as THREE from "three";

/** Free every geometry, material and texture still attached to a scene graph. */
export function disposeScene(root: THREE.Object3D) {
  const geos = new Set<THREE.BufferGeometry>();
  const mats = new Set<THREE.Material>();
  root.traverse((o) => {
    const m = o as THREE.Object3D & { geometry?: THREE.BufferGeometry; material?: THREE.Material | THREE.Material[] };
    if (m.geometry) geos.add(m.geometry);
    if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => mats.add(x));
    if (o instanceof THREE.InstancedMesh) o.dispose();
  });
  geos.forEach((g) => g.dispose());
  mats.forEach((mat) => {
    disposeMaterialTextures(mat);
    mat.dispose();
  });
}

/** Dispose the textures referenced by a material (map, alphaMap, …). */
export function disposeMaterialTextures(mat: THREE.Material) {
  for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
}

/** Dispose a material that is being swapped out, together with its textures. */
export function disposeMaterial(mat: THREE.Material | THREE.Material[]) {
  (Array.isArray(mat) ? mat : [mat]).forEach((m) => {
    disposeMaterialTextures(m);
    m.dispose();
  });
}
