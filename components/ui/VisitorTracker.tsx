"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/notify";

/**
 * Counts client-side route changes. The first page view and all link clicks are sent by the
 * inline `trackerScript` (lib/notify.ts), which runs before React hydrates.
 */
export const VisitorTracker = () => {
  const pathname = usePathname();
  const seen = useRef<string | null>(null);

  useEffect(() => {
    if (seen.current === null) {
      seen.current = pathname; // initial load: already counted by the inline tracker
      return;
    }
    if (seen.current === pathname) return;
    seen.current = pathname;
    track("pageview", { path: pathname });
  }, [pathname]);

  return null;
};
