"use client";

import { useEffect } from "react";
import { sendTelegramNotification } from "@/lib/telegram";

export const VisitorTracker = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const alreadyNotified = sessionStorage.getItem("visit_notified");
      if (!alreadyNotified) {
        sessionStorage.setItem("visit_notified", "true");
        sendTelegramNotification("visit").catch((err) =>
          console.error("Failed to notify visitor:", err)
        );
      }
    }
  }, []);

  return null;
};
