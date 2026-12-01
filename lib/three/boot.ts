/** Entry point of the lazy 3D chunk (imported dynamically by components/fde/Enhancements). */
import { SharedEngine } from "./engine";
import { mountScenes } from "./index";

let engine: SharedEngine | null = null;

export function bootScenes(): () => void {
  try {
    engine ??= new SharedEngine();
  } catch (err) {
    console.warn("3D disabled:", err);
    document.documentElement.classList.remove("webgl");
    return () => {};
  }
  const unmount = mountScenes(engine);
  return () => {
    unmount();
  };
}
