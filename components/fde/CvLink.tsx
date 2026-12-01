"use client";

import React from "react";
import { site } from "@/data/site";

/** "Download CV" link. Counted (and pinged to the owner) by the inline tracker in lib/notify.ts; `data-cv-link` triggers the 3D CV card on hover (desktop). */
export function CvLink({ className = "btn primary", children = "Download CV" }: { className?: string; children?: React.ReactNode }) {
  return (
    <a
      className={className}
      href={site.cvUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cv-link=""
    >
      {children}
    </a>
  );
}
