import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/data/projects";
import { site } from "@/data/site";
import { JsonLd, abs, pageMeta } from "@/lib/seo";
import "../../styles/case-study.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return { title: "Project not found" };
  return pageMeta({ title: `${p.title} — case study`, description: p.shortDescription, path: `/projects/${p.slug}/`, type: "article", og: `project-${p.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) notFound();
  const url = abs(`/projects/${p.slug}/`);
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const facts: [string, string][] = [];
  if (p.role) facts.push(["Role", p.role]);
  if (p.context) facts.push(["Context", p.context]);
  if (p.period) facts.push(["Period", p.period]);
  if (p.team) facts.push(["Team", p.team]);

  return (
    <main id="main" className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${url}#work`,
          name: p.title,
          headline: `${p.title} — case study`,
          description: p.fullDescription,
          url,
          dateCreated: p.year,
          keywords: p.stack.join(", "),
          about: p.stack.map((name) => ({ "@type": "Thing", name })),
          creator: { "@id": `${site.url}/#person` },
          ...(p.liveUrl ? { sameAs: p.liveUrl } : {}),
        }}
      />
      <div className="page-top">
        <Link className="back" href="/projects/">← All projects</Link>
        <div className="label" style={{ marginTop: 18 }}>{p.year} · {p.category}</div>
        <h1>{p.title}</h1>
        <p className="lead">{p.fullDescription}</p>
        {facts.length > 0 && (
          <dl className="cs-facts" aria-label="Project facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        )}
      </div>
      <div className="detail">
        <div className="prose">
          <h2>The problem</h2>
          <p>{p.problem}</p>
          {p.challenges && p.challenges.length > 0 && (
            <>
              <h2>What was hard</h2>
              <ul className="cs-hard">{p.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
            </>
          )}
          <h2>What I built</h2>
          <p>{p.solution}</p>
          {p.decisions && p.decisions.length > 0 && (
            <>
              <h2>Key decisions</h2>
              <ul className="cs-decisions">
                {p.decisions.map((d) => (
                  <li key={d.choice}>
                    <strong>{d.choice}</strong>
                    <span><span className="cs-why">Why</span>{d.why}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2>Results</h2>
          <ul className="results">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
          <p style={{ marginTop: 40 }}>
            <Link href={`/projects/${next.slug}/`} className="more">Next project: {next.title} →</Link>
          </p>
        </div>
        <aside aria-label="Project facts">
          <h2>Stack</h2>
          <ul className="tags" style={{ marginTop: 0 }}>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          {p.liveUrl && <a className="btn primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit {new URL(p.liveUrl).hostname.replace(/^www\./, "")}</a>}
          {p.githubUrl && <a className="btn" href={p.githubUrl} target="_blank" rel="noopener noreferrer">Source on GitHub</a>}
          <Link className="btn" href="/#contact">Talk about a similar project</Link>
        </aside>
      </div>
    </main>
  );
}
