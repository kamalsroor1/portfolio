"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };

/**
 * Progressive enhancement, mounted once in the root layout:
 * - reveal-on-scroll for `.rv` (with a 2.5 s safety net so nothing stays hidden),
 * - the 3D layer: three.js is fetched only after load + the first user interaction + idle,
 *   so it never competes with first paint / LCP.
 */
export function Enhancements() {
  const pathname = usePathname();

  // Hydration is deferred until first interaction (scripts/lazy-hydration-adapter.mjs); tell the
  // loader React is ready so it can replay a click made while the scripts were still loading.
  useEffect(() => {
    (window as Window & { __ksOnHydrated?: () => void }).__ksOnHydrated?.();
  }, []);

  useEffect(() => {
    // reveal (client navigations; the first page load is handled by the inline head script)
    const els = document.querySelectorAll<HTMLElement>(".rv:not(.in)");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Safety net only for elements already on or above the screen (e.g. after a jump to #anchor),
    // so sections further down still animate in when the visitor reaches them.
    const safety = setTimeout(
      () => document.querySelectorAll(".rv:not(.in)").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in");
      }),
      2500,
    );
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("webgl")) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = () => {
      if (cancelled) return;
      import("@/lib/three/boot")
        .then(({ bootScenes }) => {
          if (!cancelled) cleanup = bootScenes();
        })
        .catch((err: unknown) => {
          console.warn("3D disabled:", err);
          root.classList.remove("webgl");
        });
    };
    // Wait for the first real interaction (scroll, touch, pointer, key): 3D never runs during the
    // initial load, so it can't delay first paint / LCP or add blocking time; then wait for idle.
    const EVENTS = ["pointermove", "pointerdown", "touchstart", "scroll", "wheel", "keydown"] as const;
    const idle = () => {
      EVENTS.forEach((e) => removeEventListener(e, idle));
      const w = window as IdleWindow;
      if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1200 });
      else setTimeout(start, 200);
    };
    const arm = () => EVENTS.forEach((e) => addEventListener(e, idle, { passive: true, once: true }));
    // The first interaction may already have happened: it is what started hydration.
    if ((window as Window & { __ksInteracted?: number }).__ksInteracted) idle();
    else if (document.readyState === "complete") arm();
    else addEventListener("load", arm, { once: true });

    return () => {
      cancelled = true;
      removeEventListener("load", arm);
      EVENTS.forEach((e) => removeEventListener(e, idle));
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
