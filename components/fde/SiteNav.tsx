"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nav, site } from "@/data/site";
import { CvLink } from "./CvLink";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    // Full-screen menu: lock the page behind it, move focus in, close on Esc or when the layout turns desktop.
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const mq = matchMedia("(min-width: 1081px)");
    const onWide = () => mq.matches && setOpen(false);
    addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <a className="skip sr-only-focusable" href="#main">Skip to content</a>
      <nav className="site-nav" aria-label="Main">
        <div className="wrap">
          <Link className="brand" href="/">
            {site.name}
            <span>{site.jobTitle}</span>
          </Link>
          <div className="nav-links">
            {nav.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </div>
          <CvLink className="btn sm primary nav-cta" />
          <button
            ref={btnRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      <div ref={menuRef} id="mobile-menu" className={open ? "mobile-menu open" : "mobile-menu"} hidden={!open}>
        {nav.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <CvLink className="btn primary" />
      </div>
    </>
  );
}
