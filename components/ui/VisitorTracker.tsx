"use client";

import { useEffect } from "react";

export const VisitorTracker = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const alreadyNotified = sessionStorage.getItem("visit_notified");
      if (!alreadyNotified) {
        sessionStorage.setItem("visit_notified", "true");
        fetch("/api/notify-visit", { method: "POST" }).catch((err) =>
          console.error("Failed to notify visitor:", err)
        );
      }
    }
  }, []);

  return null;
};
