import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

const SITE_UPDATED = new Date("2026-11-21");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: abs("/projects/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: abs("/blog/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: abs("/contact/"), lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.6 },
    ...projects.map((p) => ({ url: abs(`/projects/${p.slug}/`), lastModified: SITE_UPDATED, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...blogPosts.map((p) => ({ url: abs(`/blog/${p.slug}/`), lastModified: new Date(`${p.publishDate} 12:00 UTC`), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
