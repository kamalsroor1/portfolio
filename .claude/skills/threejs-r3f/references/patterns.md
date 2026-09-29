# R3F patterns for Next.js 16 static export

## Lazy wrapper with poster fallback
```tsx
// components/three/HeroScene.lazy.tsx
"use client";
import dynamic from "next/dynamic";

const Poster = () => (
  <div
    aria-hidden
    className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(124_58_237/0.18),transparent_60%)]"
  />
);

export const HeroSceneLazy = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: Poster,
});
```

## Shared canvas with performance defaults
```tsx
// components/three/SceneCanvas.tsx
"use client";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor, Preload } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { Suspense, useState, type ReactNode } from "react";
import { useInView } from "./useInView";

export function SceneCanvas({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} aria-hidden className={className}>
      <Canvas
        dpr={dpr}
        frameloop={reduce || !inView ? "demand" : "always"}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PerformanceMonitor onDecline={() => setDpr([1, 1.25])} onIncline={() => setDpr([1, 2])} />
        <AdaptiveDpr pixelated />
        <Suspense fallback={null}>{children}</Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
}
```

```ts
// components/three/useInView.ts
"use client";
import { useEffect, useRef, useState } from "react";
export function useInView<T extends Element>(rootMargin = "100px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [rootMargin]);
  return { ref, inView };
}
```

## Instanced particle / node field
```tsx
"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export function NodeField({ count = 600 }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () => Array.from({ length: count }, () => new THREE.Vector3().randomDirection().multiplyScalar(2 + Math.random() * 2)),
    [count],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.1;
    seeds.forEach((p, i) => {
      dummy.position.set(p.x, p.y + Math.sin(t + i) * 0.05, p.z);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.rotation.y = t * 0.5;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.015, 8, 8]} />
      <meshBasicMaterial color="#a78bfa" toneMapped={false} />
    </instancedMesh>
  );
}
```

## Pointer parallax (no React state)
```tsx
useFrame((state, delta) => {
  group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.3, 4, delta);
  group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.2, 4, delta);
});
```

## Scroll-linked camera (with drei ScrollControls) — only for dedicated 3D pages
Prefer driving a `ref` from Framer Motion's `useScroll` on normal pages so native scrolling stays intact:
```tsx
const { scrollYProgress } = useScroll();
useFrame(() => { camera.position.z = 6 - scrollYProgress.get() * 2; });
```

## glTF model
```tsx
import { useGLTF } from "@react-three/drei";
export function Model(props: JSX.IntrinsicElements["group"]) {
  const { scene } = useGLTF("/models/hero.glb"); // compressed with gltf-transform
  return <primitive object={scene} {...props} />;
}
useGLTF.preload("/models/hero.glb");
```
Compress with `npx @gltf-transform/cli optimize in.glb public/models/hero.glb --compress meshopt --texture-compress webp`. Put decoders locally if you use Draco, since the site is static.

## Custom shader material
```tsx
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";
const GradientMaterial = shaderMaterial(
  { uTime: 0, uColorA: new THREE.Color("#7c3aed"), uColorB: new THREE.Color("#06b6d4") },
  /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  /* glsl */ `uniform float uTime; uniform vec3 uColorA; uniform vec3 uColorB; varying vec2 vUv;
             void main(){ float m = 0.5 + 0.5 * sin(vUv.x * 3. + uTime * .3); gl_FragColor = vec4(mix(uColorA,uColorB,m), 1.); }`,
);
extend({ GradientMaterial });
// update uTime via a ref in useFrame: mat.current.uTime += delta
```
(Declare the JSX type via module augmentation of `ThreeElements` for TypeScript.)
