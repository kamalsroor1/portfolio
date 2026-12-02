import { ImageResponse } from "next/og";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { OgCard } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One 1200×630 preview per page, generated at build time into out/og/<key>.png (see ogImageFor in lib/seo.tsx). */
const CARDS: Record<string, { eyebrow: string; title: string; subtitle?: string }> = {
  "page-projects": { eyebrow: "Case studies", title: "Shipped for clients and for myself", subtitle: `${projects.length} backends, SaaS and ERPs across Saudi Arabia and Egypt` },
  "page-blog": { eyebrow: "Writing", title: "Notes from building real systems", subtitle: "System design, backends and AI in the developer workflow" },
  "page-posts": { eyebrow: "On LinkedIn", title: "Short notes on backend and AI engineering", subtitle: "Recent posts in Arabic and English" },
  "page-about": { eyebrow: "About", title: "Who is Kamal Sroor?", subtitle: "Senior Backend & Forward Deployed Engineer in Cairo. 7+ years, Egypt and Saudi Arabia." },
  "page-fde": { eyebrow: "Explainer", title: "What is a Forward Deployed Engineer?", subtitle: "The role, the skills, how it differs from backend and solutions engineering, and real examples" },
  "page-contact": { eyebrow: "Contact", title: "Hiring a Senior Backend or Forward Deployed Engineer?", subtitle: "Remote, or on-site in KSA, UAE or Qatar" },
  ...Object.fromEntries(projects.map((p) => [`project-${p.slug}`, { eyebrow: `Case study · ${p.year} · ${p.category}`, title: p.title, subtitle: p.shortDescription }])),
  ...Object.fromEntries(blogPosts.map((b) => [`blog-${b.slug}`, { eyebrow: `Article · ${b.category} · ${b.readTime}`, title: b.title, subtitle: b.summary }])),
};

export function generateStaticParams() {
  return Object.keys(CARDS).map((key) => ({ slug: `${key}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const card = CARDS[slug.replace(/\.png$/, "")];
  return new ImageResponse(<OgCard {...card} />, { width: 1200, height: 630 });
}
