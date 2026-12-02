import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { pageMeta } from "@/lib/seo";
import { cleanTitle } from "@/lib/text";
import { FilterList } from "@/components/fde/FilterList";

export const metadata: Metadata = pageMeta({
  title: "Writing — notes from building real systems",
  description: "Articles by Kamal Sroor on system design, Laravel, databases and using AI across the developer workflow.",
  path: "/blog/",
  og: "page-blog",
});

export default function BlogPage() {
  return (
    <main id="main" className="wrap" style={{ paddingBottom: 96 }}>
      <div className="page-top">
        <Link className="back" href="/">← Home</Link>
        <div className="label" style={{ marginTop: 18 }}>Writing</div>
        <h1>Notes from building real systems.</h1>
        <p className="lead">{blogPosts.length} articles on system design, backends and AI in the developer workflow.</p>
        <canvas className="scene3d tests3d page3d" data-scene="tests" role="img" aria-label="1,600 API endpoints turning green as tests pass" />
      </div>
      <FilterList
        mode="search"
        items={blogPosts.map((p) => ({
          key: p.slug,
          group: p.category,
          meta: `${p.category} · ${p.readTime}`,
          title: cleanTitle(p.title),
          href: `/blog/${p.slug}/`,
          text: p.summary,
        }))}
      />
    </main>
  );
}
