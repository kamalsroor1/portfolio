---
name: threejs-r3f
description: Build performant, accessible 3D for this Next.js 16 static-export site with three.js, React Three Fiber v9, drei v10 and postprocessing — setup, SSR-safe lazy loading, hero scenes, particles, shaders, glTF models, scroll-linked cameras, and performance/accessibility rules. Use whenever the task mentions 3D, three.js, R3F, WebGL, WebGPU, shader, GLSL, canvas scene, particles, glTF/GLB model, or an interactive 3D background.
---

# three.js + React Three Fiber

## 1. Setup (once)
```bash
npm install three @react-three/fiber @react-three/drei --legacy-peer-deps
npm install -D @types/three --legacy-peer-deps
# optional effects
npm install @react-three/postprocessing postprocessing --legacy-peer-deps
```
Verified compatible (2026-09): three 0.186, @react-three/fiber 9.8 (React ≥19 <19.4), drei 10.7, postprocessing wrapper 3.1. Keep a single copy of `three` (`npm ls three`).

## 2. Architecture
```
components/three/
  SceneCanvas.tsx      // "use client" — <Canvas> with shared perf defaults
  HeroScene.tsx        // "use client" — the actual scene graph
  HeroScene.lazy.tsx   // "use client" — next/dynamic(ssr:false) + poster fallback
```
- Pages (server components) import only the `*.lazy.tsx` wrapper.
- `next/dynamic` with `ssr: false` is **only allowed inside a client component** in the App Router.
- The fallback is a static gradient/image with the same size → zero CLS, and the LCP never waits for WebGL.

Full templates: [references/patterns.md](references/patterns.md).

## 3. Non-negotiable performance rules
Details and a profiling recipe: [references/performance.md](references/performance.md).
1. `dpr={[1, 2]}` (never uncapped), `gl={{ antialias: false, powerPreference: "high-performance" }}` when using postprocessing AA.
2. `frameloop="demand"` for static or scroll-driven scenes (+ `invalidate()`); `"always"` only for continuous animation, and pause it when off-screen (IntersectionObserver) or the tab is hidden.
3. In `useFrame`: mutate refs only — no `setState`, no `new Vector3()`; multiply by `delta` for frame-rate independence.
4. Repeated objects → `<Instances>` / `InstancedMesh`; share geometries and materials.
5. Assets: glTF compressed with `gltf-transform` (Meshopt or Draco) + KTX2 textures; `useGLTF.preload()`; budget under 1.5 MB total for the hero.
6. Adaptive quality: `<PerformanceMonitor onDecline={...}>` + `<AdaptiveDpr pixelated />`; a lighter variant (fewer particles, no post FX) on mobile or low `navigator.hardwareConcurrency`.
7. Dispose imperatively created textures, render targets and geometries in effect cleanups.

## 4. Accessibility and UX
- `useReducedMotion()` → render a single static frame (`frameloop="never"` after the first render) or stop auto-rotation.
- Decorative canvas: wrap it in `aria-hidden="true"` and keep it out of the tab order; never put essential text only inside WebGL.
- Don't capture the wheel/touch scroll (`OrbitControls enableZoom={false}`, and on touch let the page scroll).
- WebGL unavailable → keep the poster fallback (check via an `onCreated` try/catch or an error boundary).

## 5. Art direction for this brand
Dark, premium and quiet: near-black background with fog (`<fog attach="fog" args={["#0a0a0f", 8, 22]} />`), one key light plus a soft rim in violet `#7c3aed` / cyan `#06b6d4`, matte or glassy materials (`MeshTransmissionMaterial` sparingly), slow motion (rotation ≤ 0.1 rad/s), subtle mouse parallax (≤ 0.3 units), very restrained bloom (intensity ≤ 0.6, a high luminance threshold). Ideas: floating abstract node network ("backend systems"), wireframe globe of integrations, particle field that forms the initials "KS", glass terminal window.

## 6. Verify
1. Browser preview: no console errors/warnings, the fallback shows first, the scene fades in.
2. FPS sample (see performance.md) ≥ 55 on desktop.
3. Reduced motion emulation → static.
4. `npx next build --webpack` succeeds; note the added JS size of the lazy chunk.
