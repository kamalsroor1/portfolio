# 3D performance playbook

## Budgets (hero scene)
| Metric | Desktop | Mobile |
|---|---|---|
| FPS | ≥ 55 | ≥ 30 (or static variant) |
| Draw calls (`gl.info.render.calls`) | < 100 | < 50 |
| Triangles | < 300k | < 100k |
| Lazy JS chunk (three + r3f + drei used parts) | ~ 250 KB gzip max | same, loaded after LCP |
| Assets (glb + textures) | < 1.5 MB | < 800 KB |

## Measure FPS in the browser pane (javascript_tool)
```js
await new Promise((resolve) => {
  let frames = 0; const start = performance.now();
  function tick(now) { frames++; if (now - start < 3000) requestAnimationFrame(tick); else resolve(Math.round(frames / 3)); }
  requestAnimationFrame(tick);
});
```
For draw calls, temporarily expose the renderer in `onCreated={({ gl }) => (window.__gl = gl)}` during debugging only, then read `__gl.info.render`.

## Checklist
- [ ] `dpr` capped at 2; drops under `PerformanceMonitor` decline.
- [ ] No per-frame allocations (`new` inside `useFrame`); no React state updates per frame.
- [ ] Loop paused off-screen and on `visibilitychange`.
- [ ] Instancing for any repeated mesh > 20 copies.
- [ ] Textures power-of-two where possible, KTX2/WebP, `anisotropy` ≤ 4.
- [ ] Shadows off unless essential; if on, a single light with a small `shadow-mapSize` or baked `ContactShadows`/`AccumulativeShadows` with `frames` limited.
- [ ] Postprocessing: one `EffectComposer`, `multisampling={0}` with SMAA/FXAA, only the effects you can justify.
- [ ] Materials: prefer `MeshStandardMaterial`/`MeshBasicMaterial`; `MeshTransmissionMaterial` is expensive — lower `samples`/`resolution`.
- [ ] `useGLTF.preload` + Suspense; no layout shift when the canvas mounts.
- [ ] Reduced motion → static.

## Mobile strategy
Detect via `matchMedia("(max-width: 768px)")` or `navigator.hardwareConcurrency <= 4` inside the client scene and reduce particle count by 3–4×, disable post FX, and use `dpr={[1, 1.5]}`. If it still can't hold 30 fps, render the poster only.
