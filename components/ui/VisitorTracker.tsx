"use client";

import { useEffect } from "react";
import { notify } from "@/lib/notify";

export const VisitorTracker = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      let first = false;
      try {
        first = !sessionStorage.getItem("visit_notified");
        if (first) sessionStorage.setItem("visit_notified", "true");
      } catch {
        return; // storage blocked (in-app webviews, strict privacy modes)
      }
      if (first) {
        // after load + idle, so the ping never competes with first paint
        const ping = () => notify("visit");
        const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
        const later = () => (w.requestIdleCallback ? w.requestIdleCallback(ping, { timeout: 4000 }) : setTimeout(ping, 2000));
        if (document.readyState === "complete") later();
        else addEventListener("load", later, { once: true });
      }
    }
  }, []);

  return null;
};
