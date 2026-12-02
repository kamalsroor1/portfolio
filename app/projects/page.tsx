import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";
import { FilterList } from "@/components/fde/FilterList";

export const metadata: Metadata = pageMeta({
  title: "Projects & case studies",
  description: `${projects.length} case studies by Kamal Sroor: SaaS, e-commerce, logistics and ERP backends across Saudi Arabia and Egypt.`,
  path: "/projects/",
  og: "page-projects",
});

const GROUPS = [
  { value: "saas", label: "SaaS" },
  { value: "backend", label: "Backend" },
  { value: "fullstack", label: "Full-stack" },
];

export default function ProjectsPage() {
  const sorted = [...projects].sort((a, b) => Number(b.year) - Number(a.year));
  return (
    <main id="main" className="wrap" style={{ paddingBottom: 96 }}>
      <div className="page-top">
        <Link className="back" href="/">← Home</Link>
        <div className="label" style={{ marginTop: 18 }}>Projects</div>
        <h1>Shipped for clients and for myself.</h1>
        <p className="lead">{projects.length} case studies. Each page covers the problem, what I built and what changed.</p>
        <canvas className="scene3d graph3d page3d" data-scene="graph" role="img" aria-label="Diagram: one core system connected to banks, payment gateways, shipping APIs and messaging" />
      </div>
      <FilterList
        mode="groups"
        groups={GROUPS}
        items={sorted.map((p) => ({
          key: p.slug,
          group: p.category,
          meta: `${p.year} · ${p.category}`,
          title: p.title,
          href: `/projects/${p.slug}/`,
          text: p.shortDescription,
        }))}
      />
    </main>
  );
}
