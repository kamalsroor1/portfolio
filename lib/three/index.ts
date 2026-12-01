import type { MountOptions, SceneApi, SceneContext, SharedEngine } from "./engine";
import { disposeScene } from "./scenes/dispose";
import { globeScene } from "./scenes/globe";
import { graphScene } from "./scenes/graph";
import { agentScene } from "./scenes/agent";
import { migrateScene } from "./scenes/migrate";
import { shelvesScene } from "./scenes/shelves";
import { ragScene } from "./scenes/rag";
import { pipelineScene } from "./scenes/pipeline";
import { posScene } from "./scenes/pos";
import { testsScene } from "./scenes/tests";
import { nameScene } from "./scenes/name";
import { bgScene } from "./scenes/bg";
import { cvcardScene } from "./scenes/cvcard";

type Build = (ctx: SceneContext) => SceneApi;

/** Wrap a scene so that unmounting also frees every GPU resource left in its scene graph. */
const withCleanup = (build: Build): Build => (ctx) => {
  const api = build(ctx);
  return {
    ...api,
    dispose() {
      api.dispose?.();
      disposeScene(ctx.scene);
    },
  };
};

/** In-flow scenes: [data-scene name, builder, options]. */
const SCENES: [string, Build, MountOptions][] = [
  ["globe", globeScene, { fov: 35 }],
  ["graph", graphScene, { fov: 40 }],
  ["agent", agentScene, { fov: 32 }],
  ["migrate", migrateScene, { fov: 30 }],
  ["shelves", shelvesScene, { fov: 30 }],
  ["rag", ragScene, { fov: 38 }],
  ["pipeline", pipelineScene, { fov: 30 }],
  ["pos", posScene, { fov: 32 }],
  ["tests", testsScene, { fov: 30 }],
  ["name", nameScene, { fov: 30 }],
];

/** Classes added to a scene's canvas once mounted (CSS fades them in). */
const ON_CLASS = new Set(["globe", "bg"]);

/**
 * Mount every 3D scene found on the page (by `data-scene`). Missing canvases are skipped.
 * Returns one cleanup that unmounts them all.
 */
export function mountScenes(engine: SharedEngine): () => void {
  const cleanups: (() => void)[] = [];
  const find = (name: string) => document.querySelector<HTMLCanvasElement>(`canvas[data-scene="${name}"]`);
  const mount = (name: string, build: Build, opts: MountOptions) => {
    const canvas = find(name);
    if (!canvas) return;
    try {
      const off = engine.mount(canvas, withCleanup(build), opts);
      if (!off) return;
      cleanups.push(off);
      if (ON_CLASS.has(name)) {
        canvas.classList.add("on");
        cleanups.push(() => canvas.classList.remove("on"));
      }
    } catch (err) {
      // one broken scene must not take the others down
      console.warn(`3D scene "${name}" failed:`, err);
    }
  };

  for (const [name, build, opts] of SCENES) mount(name, build, opts);

  // decorative, desktop-only extras
  if (!engine.mobile && !engine.reduce) {
    mount("bg", bgScene, { fov: 50, alwaysVisible: true, maxDpr: 1 });
    if (matchMedia("(hover: hover)").matches) mount("cvcard", cvcardScene, { fov: 35, alwaysVisible: true });
  }

  return () => {
    while (cleanups.length) cleanups.pop()?.();
  };
}
