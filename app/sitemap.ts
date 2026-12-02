import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { abs } from "@/lib/seo";
import { linkedinUpdatedAt } from "@/data/linkedin";

export const dynamic = "force-static";

/** Build time: the site is rebuilt on every content change, so this is the real last change. */
const SITE_UPDATED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: abs("/projects/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: abs("/blog/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: abs("/posts/"), lastModified: new Date(linkedinUpdatedAt ?? SITE_UPDATED), changeFrequency: "daily", priority: 0.7 },
    { url: abs("/about/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: abs("/forward-deployed-engineer/"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: abs("/contact/"), lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.6 },
    ...projects.map((p) => ({ url: abs(`/projects/${p.slug}/`), lastModified: SITE_UPDATED, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...blogPosts.map((p) => ({ url: abs(`/blog/${p.slug}/`), lastModified: new Date(`${p.publishDate} 12:00 UTC`), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
