import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";
import { JsonLd, OG_IMAGE, abs, pageMeta } from "@/lib/seo";
import { renderMarkdown } from "@/lib/markdown";
import { cleanTitle } from "@/lib/text";
import "../../styles/article.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

const iso = (d: string) => new Date(`${d} 12:00 UTC`).toISOString().slice(0, 10);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };
  return pageMeta({ title: cleanTitle(post.title), description: post.summary, path: `/blog/${post.slug}/`, type: "article", publishedTime: iso(post.publishDate), og: `blog-${post.slug}` });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const url = abs(`/blog/${post.slug}/`);
  const newest = (a: (typeof blogPosts)[number], b: (typeof blogPosts)[number]) => Date.parse(b.publishDate) - Date.parse(a.publishDate);
  const rest = blogPosts.filter((p) => p.slug !== post.slug).sort(newest);
  const others = [...rest.filter((p) => p.category === post.category), ...rest.filter((p) => p.category !== post.category)].slice(0, 3);

  return (
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: cleanTitle(post.title),
          description: post.summary,
          datePublished: iso(post.publishDate),
          dateModified: iso(post.publishDate),
          inLanguage: "en",
          url,
          mainEntityOfPage: url,
          image: OG_IMAGE.url,
          author: { "@id": `${site.url}/#person`, "@type": "Person", name: site.name, url: abs("/") },
          publisher: { "@id": `${site.url}/#person` },
          articleSection: post.category,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
            { "@type": "ListItem", position: 2, name: "Writing", item: abs("/blog/") },
            { "@type": "ListItem", position: 3, name: cleanTitle(post.title), item: url },
          ],
        }}
      />
      <article className="wrap">
        <div className="page-top">
          <Link className="back" href="/blog/">← All articles</Link>
          <div className="label" style={{ marginTop: 18 }}>{post.category} · {post.readTime}</div>
          <h1>{post.title}</h1>
          <p className="muted" style={{ margin: 0, fontSize: 15 }}>
            By {site.name} · <time dateTime={iso(post.publishDate)}>{post.publishDate}</time>
          </p>
        </div>
        <div className="prose" style={{ paddingBottom: 56 }}>{renderMarkdown(post.content)}</div>
        {post.linkedinUrl && (
          <p className="source-link">
            <a href={post.linkedinUrl} target="_blank" rel="noopener noreferrer">Originally shared on LinkedIn ↗</a>
          </p>
        )}
      </article>
      <section className="wrap" aria-labelledby="more-h" style={{ borderTop: "1px solid var(--color-line)", padding: "56px 20px 96px" }}>
        <h2 id="more-h" className="label">More writing</h2>
        <div className="card-grid">
          {others.map((p) => (
            <article className="pcard" key={p.slug}>
              <div className="meta">{p.category} · {p.readTime}</div>
              <h3><Link href={`/blog/${p.slug}/`}>{cleanTitle(p.title)}</Link></h3>
              <p>{p.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
