import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main" className="wrap" style={{ padding: "96px 20px 140px" }}>
      <div className="label">404</div>
      <h1 style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", margin: "14px 0" }}>This page doesn&apos;t exist.</h1>
      <p className="lead">It may have moved. Start from the home page or the case studies.</p>
      <div className="cta">
        <Link className="btn primary" href="/">Home</Link>
        <Link className="btn" href="/projects/">Projects</Link>
      </div>
    </main>
  );
}
