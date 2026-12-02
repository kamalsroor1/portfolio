import type { Metadata } from "next";
import Link from "next/link";
import { fde, FDE_PUBLISHED } from "@/data/fde";
import { site } from "@/data/site";
import { JsonLd, abs, ogImageFor, pageMeta } from "@/lib/seo";
import { CvLink } from "@/components/fde/CvLink";
import "../styles/fde.css";

const PATH = "/forward-deployed-engineer/";
const TITLE = "What is a Forward Deployed Engineer? Role, skills and examples";
const DESCRIPTION =
  "What a Forward Deployed Engineer (FDE) does, how the role differs from backend and solutions engineers, the skills it needs, and real examples.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: FDE_PUBLISHED,
  og: "page-fde",
});

export default function ForwardDeployedEngineerPage() {
  const c = fde.en;
  const url = abs(PATH);

  return (
    <main id="main" className="wrap fde-page" lang={c.lang} dir={c.dir}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${url}#article`,
          headline: c.title,
          description: c.definition[0],
          url,
          mainEntityOfPage: url,
          inLanguage: "en",
          datePublished: FDE_PUBLISHED,
          dateModified: FDE_PUBLISHED,
          image: ogImageFor("page-fde", TITLE).url,
          author: { "@id": `${site.url}/#person` },
          publisher: { "@id": `${site.url}/#person` },
          about: { "@type": "Thing", name: "Forward Deployed Engineer" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          inLanguage: "en",
          mainEntity: c.faq.items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: c.breadcrumb.home, item: abs("/") },
            { "@type": "ListItem", position: 2, name: c.breadcrumb.page, item: url },
          ],
        }}
      />

      <article>
        <header className="page-top">
          <Link className="back" href="/">{c.back}</Link>
          <div className="label" style={{ marginTop: 18 }}>{c.label}</div>
          <h1>{c.title}</h1>
          <div className="fde-answer">
            {c.definition.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined}>{p}</p>
            ))}
          </div>
        </header>
        <canvas className="scene3d pipe3d fde-3d" data-scene="pipeline" role="img" aria-label="A request travelling from the customer through the backend and back" />

        <div className="prose fde-body">
          <p className="fde-note">{c.nameNote}</p>

          <section aria-labelledby="fde-daily">
            <h2 id="fde-daily">{c.daily.heading}</h2>
            <p>{c.daily.intro}</p>
            <ul>
              {c.daily.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section aria-labelledby="fde-companies">
            <h2 id="fde-companies">{c.companies.heading}</h2>
            <p>{c.companies.intro}</p>
            <ul>
              {c.companies.items.map((item) => (
                <li key={item.name}><strong>{item.name}:</strong> {item.text}</li>
              ))}
            </ul>
            <p>{c.companies.note}</p>
          </section>
        </div>

        <section className="fde-compare" aria-labelledby="fde-compare">
          <div className="prose">
            <h2 id="fde-compare">{c.compare.heading}</h2>
            <p>{c.compare.intro}</p>
          </div>
          <div className="fde-table" role="region" aria-labelledby="fde-compare-cap" tabIndex={0}>
            <table>
              <caption id="fde-compare-cap">{c.compare.caption}</caption>
              <thead>
                <tr>
                  {c.compare.columns.map((col, i) =>
                    i === 0 ? <td key="corner" /> : <th key={col} scope="col">{col}</th>,
                  )}
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.cells.map((cell, i) => <td key={i}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="prose fde-takeaway">{c.compare.note}</p>
        </section>

        <div className="prose fde-body">
          <section aria-labelledby="fde-skills">
            <h2 id="fde-skills">{c.skills.heading}</h2>
            <p>{c.skills.intro}</p>
            {c.skills.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="fde-when">
            <h2 id="fde-when">{c.when.heading}</h2>
            <p>{c.when.intro}</p>
            <ul>
              {c.when.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p>{c.when.note}</p>
          </section>
        </div>

        <section className="fde-how" aria-labelledby="fde-how">
          <div className="prose">
            <h2 id="fde-how">{c.how.heading}</h2>
            <p>{c.how.text}</p>
          </div>
          <div className="fde-examples">
            {c.how.examples.map((ex) => (
              <article key={ex.title} className="pcard">
                <div className="meta">{ex.meta}</div>
                <h3>{ex.title}</h3>
                <p>{ex.text}</p>
                <Link className="fde-more" href={ex.link.href}>{ex.link.label} →</Link>
              </article>
            ))}
          </div>
          <p className="prose fde-links">
            {c.how.more.before}
            <Link href={c.how.more.projects.href}>{c.how.more.projects.label}</Link>
            {c.how.more.between}
            <Link href={c.how.more.about.href}>{c.how.more.about.label}</Link>
            {c.how.more.after}
          </p>
        </section>

        <section className="fde-faq" aria-labelledby="fde-faq">
          <h2 id="fde-faq">{c.faq.heading}</h2>
          <div className="faq">
            {c.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="fde-cta" aria-labelledby="fde-cta">
          <h2 id="fde-cta">{c.cta.heading}</h2>
          <p>{c.cta.text}</p>
          <div className="fde-cta-row">
            <Link className="btn primary" href="/contact/">{c.cta.contact}</Link>
            <CvLink className="btn">{c.cta.cv}</CvLink>
          </div>
        </section>
      </article>
    </main>
  );
}
