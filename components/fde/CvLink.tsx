"use client";

import React from "react";
import { site } from "@/data/site";
import { notify } from "@/lib/notify";

/** "Download CV" link. Pings the owner via /notify.php; `data-cv-link` triggers the 3D CV card on hover (desktop). */
export function CvLink({ className = "btn primary", children = "Download CV" }: { className?: string; children?: React.ReactNode }) {
  return (
    <a
      className={className}
      href={site.cvUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cv-link=""
      onClick={() => {
        notify("cv");
      }}
    >
      {children}
    </a>
  );
}
