import Link from "next/link";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© 2026 {site.name} · {site.tagline}</span>
        <nav aria-label="Footer">
          <Link href="/about/">About</Link>
          <Link href="/forward-deployed-engineer/">What is an FDE?</Link>
          <Link href="/projects/">Projects</Link>
          <Link href="/blog/">Writing</Link>
          <Link href="/contact/">Contact</Link>
          <a href={site.github} rel="me noopener noreferrer" target="_blank">GitHub</a>
          <a href={site.linkedin} rel="me noopener noreferrer" target="_blank">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
