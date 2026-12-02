import type { Metadata } from "next";
import Link from "next/link";
import { site, story, facts, education, certifications, aboutIntro } from "@/data/site";
import { experience, caseStudies } from "@/data/work";
import { toolbox, practices, domains } from "@/data/skills";
import { getProjectBySlug } from "@/data/projects";
import { JsonLd, abs, pageMeta } from "@/lib/seo";
import { CvLink } from "@/components/fde/CvLink";
import "../styles/about.css";

export const metadata: Metadata = pageMeta({
  title: "About Kamal Sroor — Senior Backend & Forward Deployed Engineer",
  description:
    "Who is Kamal Sroor? A Cairo-based backend and forward deployed engineer: 7+ years of Laravel and FastAPI, AI agents, available in 15 days.",
  path: "/about/",
  og: "page-about",
});

const fact = (label: string) => facts.find((f) => f.label === label)?.value ?? "";
const SELECTED = ["erp-copilot", "mapp-multi-tenant-ecommerce", "al-taawoun-fc-portal", "abudiyab-rent-a-car", "ettazenn-wellness-health-app", "theqa-qa-platform"];

export default function AboutPage() {
  const answer = aboutIntro;

  const selected = SELECTED.map(getProjectBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const links: { label: string; href: string; external?: boolean }[] = [
    { label: site.email, href: `mailto:${site.email}` },
    { label: `WhatsApp ${site.phone}`, href: site.whatsapp, external: true },
    { label: "LinkedIn · kamal-sroor", href: site.linkedin, external: true },
    { label: "GitHub · kamalsroor1", href: site.github, external: true },
  ];

  return (
    <main id="main" className="wrap" style={{ paddingBottom: 96 }}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${abs("/about/")}#profilepage`,
              url: abs("/about/"),
              name: `About ${site.name}`,
              description: answer,
              inLanguage: "en",
              isPartOf: { "@id": `${site.url}/#website` },
              mainEntity: { "@id": `${site.url}/#person` },
              breadcrumb: { "@id": `${abs("/about/")}#breadcrumb` },
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${abs("/about/")}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
                { "@type": "ListItem", position: 2, name: "About", item: abs("/about/") },
              ],
            },
          ],
        }}
      />

      <div className="page-top">
        <Link className="back" href="/">← Home</Link>
        <div className="label" style={{ marginTop: 18 }}>About</div>
        <h1>About {site.name}</h1>
        <p className="about-answer">{answer}</p>
        <canvas className="scene3d about-globe" data-scene="globe" role="img" aria-label="Globe with arcs from Cairo to Saudi Arabia, the UAE and Qatar" />
      </div>

      <section className="about-glance" aria-labelledby="glance">
        <figure className="about-photo">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP set */}
          <img
            src="/images/kamal-640.webp"
            srcSet="/images/kamal-400.webp 400w, /images/kamal-640.webp 640w, /images/kamal-842.webp 842w"
            sizes="(max-width: 900px) 300px, 300px"
            width={842}
            height={1264}
            alt={`Portrait of ${site.name}, ${site.jobTitle}`}
            decoding="async"
          />
        </figure>
        <div>
          <div className="label">At a glance</div>
          <h2 id="glance" style={{ fontSize: 30, letterSpacing: "-0.025em", fontWeight: 800, margin: "12px 0 20px" }}>Who he is in one list</h2>
          <dl className="about-facts">
            <div><dt>Name</dt><dd>{site.fullName}</dd></div>
            <div><dt>Role</dt><dd>{site.jobTitle}</dd></div>
            {facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
            <div><dt>Education</dt><dd>{education.degree}, {education.school} ({education.year})</dd></div>
            <div>
              <dt>Links</dt>
              <dd>
                <a href={site.linkedin} target="_blank" rel="me noopener noreferrer">LinkedIn</a>
                {" · "}
                <a href={site.github} target="_blank" rel="me noopener noreferrer">GitHub</a>
                {" · "}
                <a href={`mailto:${site.email}`}>Email</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="about-sec" aria-labelledby="story">
        <div className="label">Story</div>
        <h2 id="story">{story.heading}</h2>
        <div className="about-story">
          {story.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ol className="about-steps" aria-label="Career timeline">
          {story.timeline.map((t) => (
            <li key={t.when + t.what}><b>{t.when}</b>{t.what}</li>
          ))}
        </ol>
      </section>

      <section className="about-sec" aria-labelledby="experience">
        <div className="label">Experience · {fact("Experience")}</div>
        <h2 id="experience">Where he has worked</h2>
        <ul className="xp">
          {experience.map((r) => (
            <li className="xp-row" key={`${r.company}-${r.when}`}>
              <span className="when">{r.when}</span>
              <div>
                <h3>{r.title}</h3><span className="co">{r.company}</span>
                <p>{r.summary}</p>
              </div>
              <span className="where">{r.where}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-sec" aria-labelledby="skills">
        <div className="label">Skills</div>
        <h2 id="skills">What he builds with</h2>
        <div className="about-tools">
          {toolbox.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="about-sub"><strong>Practices:</strong> {practices.join(" · ")}</p>
        <p className="about-sub" style={{ marginTop: 10 }}><strong>Domains:</strong> {domains.join(" · ")}</p>
      </section>

      <section className="about-sec" aria-labelledby="work">
        <div className="label">Selected work</div>
        <h2 id="work">Case studies</h2>
        <ul className="about-work">
          {selected.map((p) => (
            <li key={p.slug} className="pcard">
              <span className="meta">{p.year} · {p.category}</span>
              <h3><Link href={`/projects/${p.slug}/`}>{p.title}</Link></h3>
              <p>{p.shortDescription}</p>
            </li>
          ))}
        </ul>
        <p className="about-more">
          Also: {caseStudies.map((c) => c.title).slice(0, 2).join("; ")}. <Link href="/projects/">See all projects</Link>.
        </p>
      </section>

      <section className="about-sec" aria-labelledby="education">
        <div className="label">Education & certifications</div>
        <h2 id="education">Learning</h2>
        <ul className="about-edu">
          <li>{education.degree}, {education.school}<span>{education.year}</span></li>
          {certifications.map((c) => (
            <li key={c.name}>{c.name}, {c.issuer}<span>{c.year}</span></li>
          ))}
        </ul>
      </section>

      <section className="about-sec" aria-labelledby="contact">
        <div className="label">Contact</div>
        <h2 id="contact">Get in touch</h2>
        <p className="about-sub" style={{ marginTop: 14 }}>{site.status}. Based in {site.location.city}, {site.location.country} ({site.location.timezone}).</p>
        <div className="about-contact">
          <a className="btn primary" href={`mailto:${site.email}`}>Email me</a>
          <a className="btn" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <CvLink className="btn" />
        </div>
        <ul className="about-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} {...(l.external ? { target: "_blank", rel: "me noopener noreferrer" } : {})}>{l.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
