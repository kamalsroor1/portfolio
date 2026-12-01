"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export interface FilterItem {
  key: string;
  group: string;
  meta: string;
  title: string;
  href: string;
  text: string;
}

/** Card grid with a category filter or a search box. Every card is in the prerendered HTML (crawlable). */
export function FilterList({ items, mode, groups }: { items: FilterItem[]; mode: "search" | "groups"; groups?: { value: string; label: string }[] }) {
  const [q, setQ] = useState("");
  const [g, setG] = useState("all");
  const shown = useMemo(
    () =>
      items.filter((i) =>
        mode === "search"
          ? `${i.title} ${i.text}`.toLowerCase().includes(q.trim().toLowerCase())
          : g === "all" || i.group === g,
      ),
    [items, mode, q, g],
  );

  return (
    <>
      {mode === "search" ? (
        <div style={{ maxWidth: 420 }}>
          <label htmlFor="q" className="sr-only">Search articles</label>
          <input
            id="q"
            type="search"
            placeholder="Search articles…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ width: "100%", height: 46, borderRadius: 12, border: "1px solid var(--color-line)", background: "var(--color-bg-surface)", color: "var(--color-ink)", padding: "0 14px", fontSize: 16 }}
          />
        </div>
      ) : (
        <div className="filters" role="group" aria-label="Filter by type">
          {[{ value: "all", label: "All" }, ...(groups ?? [])].map((o) => (
            <button key={o.value} type="button" aria-pressed={g === o.value} onClick={() => setG(o.value)}>{o.label}</button>
          ))}
        </div>
      )}
      <div className="card-grid">
        {shown.map((i) => (
          <article className="pcard" key={i.key}>
            <div className="meta">{i.meta}</div>
            <h2><Link href={i.href}>{i.title}</Link></h2>
            <p>{i.text}</p>
          </article>
        ))}
      </div>
      {!shown.length && <p className="muted" style={{ marginTop: 24 }}>Nothing matches — try another word.</p>}
    </>
  );
}
