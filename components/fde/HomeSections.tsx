/* Server-rendered home sections: all copy is in the static HTML (SEO + LCP); 3D canvases are filled in later. */
import Link from "next/link";
import { site, hero, proof, story, facts, education, certifications, faq } from "@/data/site";
import { caseStudies, alsoShipped, steps, integrations, experience, openSource, type CaseStudy } from "@/data/work";
import { toolbox, practices, domains } from "@/data/skills";
import { clientCards, projects, HOME_CLIENTS } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { CvLink } from "./CvLink";
import { GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "./Icons";
import { cleanTitle } from "@/lib/text";

const Tags = ({ items }: { items: string[] }) => (
  <ul className="tags" aria-label="Stack">
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

const Psr = ({ c }: { c: CaseStudy }) => (
  <dl className="psr">
    <div><dt>Problem</dt><dd>{c.problem}</dd></div>
    <div><dt>{c.builtLabel ?? "What I built"}</dt><dd>{c.built}</dd></div>
  </dl>
);

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="copy">
          <span className="status"><i aria-hidden="true" />{site.status}</span>
          <h1>{hero.headline[0]} <em>{hero.headline[1]}</em> {hero.headline[2]}</h1>
          <p className="sub">{hero.sub}</p>
          <div className="cta">
            <CvLink />
            <a className="btn" href="#work">See the work</a>
            <a className="btn" href="#contact">Contact</a>
          </div>
          <div className="socials">
            <a className="icon-link" href={site.github} target="_blank" rel="me noopener noreferrer" aria-label="GitHub profile"><GithubIcon /></a>
            <a className="icon-link" href={site.linkedin} target="_blank" rel="me noopener noreferrer" aria-label="LinkedIn profile"><LinkedinIcon /></a>
            <a className="icon-link" href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsappIcon /></a>
            <a className="icon-link" href={`mailto:${site.email}`} aria-label="Send an email"><MailIcon /></a>
          </div>
          <p className="role">{hero.role}</p>
        </div>
        <div className="photo">
          <canvas className="globe" data-scene="globe" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP set */}
          <img
            src="/images/kamal-640.webp"
            srcSet="/images/kamal-400.webp 400w, /images/kamal-640.webp 640w, /images/kamal-842.webp 842w"
            sizes="(max-width: 760px) 280px, 430px"
            width={842}
            height={1264}
            alt="Portrait of Kamal Sroor, Senior Backend & Forward Deployed Engineer"
            fetchPriority="high"
            decoding="async"
          />
          <blockquote className="quote">“{hero.quote}”</blockquote>
        </div>
      </div>
    </header>
  );
}

export function Proof() {
  return (
    <div className="proof" role="region" aria-label="Highlights">
      <div className="wrap">
        {proof.map((p) => (
          <div className="stat" key={p.value}><b>{p.value}</b><span>{p.label}</span></div>
        ))}
      </div>
    </div>
  );
}

export function Work() {
  const byId = (id: CaseStudy["id"]) => caseStudies.find((c) => c.id === id)!;
  const [clinic, erp, ibraa, copilot, mig] = (["clinic", "erp", "ibraa", "copilot", "migration"] as const).map(byId);
  return (
    <section id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="label">Selected work</div>
        <h2 id="work-h" className="rv">Problems I solved where they happened.</h2>
        <p className="lead">Each one started with a person and a painful workflow, not a ticket.</p>
        <div className="cases">
          <article className="rv case feature">
            <div>
              <div className="meta">{clinic.meta}</div>
              <h3>{clinic.title}</h3>
              <Psr c={clinic} />
              {clinic.result && <div className="result"><div className="big">{clinic.result.value}<small>{clinic.result.caption}</small></div></div>}
              <Tags items={clinic.tags} />
            </div>
            <canvas className="scene3d agent3d" data-scene="agent" aria-hidden="true" />
            <ol className="flow" aria-label="How the agent works">
              <li><i>01 · LISTEN</i>Video call between doctor and patient</li>
              <li><i>02 · TRANSCRIBE</i>Realtime speech-to-text</li>
              <li><i>03 · DRAFT</i>Structured medical report</li>
              <li><i>04 · ACT</i>Tool calls write it into the clinic system</li>
            </ol>
          </article>

          <article className="rv case">
            <div className="meta">{erp.meta}</div>
            <h3>{erp.title}</h3>
            <Psr c={erp} />
            <Tags items={erp.tags} />
          </article>

          <article className="rv case">
            <div className="meta">{ibraa.meta}</div>
            <h3>{ibraa.title}</h3>
            <Psr c={ibraa} />
            <canvas className="scene3d pos3d" data-scene="pos" role="img" aria-label="A product is scanned: stock on the shelf drops, the till total rises, a receipt prints" />
            <Tags items={ibraa.tags} />
          </article>

          <article className="rv case wide copilot" id="erp-copilot">
            <div>
              <div className="meta">{copilot.meta} {copilot.status && <span className="badge">{copilot.status}</span>}</div>
              <h3>{copilot.title}</h3>
              <Psr c={copilot} />
              <Tags items={copilot.tags} />
            </div>
            <div>
              <ol className="flow always" aria-label="How the copilot answers">
                {copilot.flow?.map((f) => <li key={f.k}><i>{f.k}</i>{f.v}</li>)}
              </ol>
              <ul className="notes">{copilot.notes?.map((n) => <li key={n.slice(0, 24)}>{n}</li>)}</ul>
              <Link className="more" href="/projects/erp-copilot/">Read the case study →</Link>
            </div>
          </article>

          <article className="rv case wide">
            <div>
              <div className="meta">{mig.meta}</div>
              <h3>{mig.title}</h3>
              <Psr c={mig} />
              {mig.result && <div className="result"><div className="big md">{mig.result.value}<small>{mig.result.caption}</small></div></div>}
              <canvas className="scene3d tests3d" data-scene="tests" role="img" aria-label="1,600 API endpoints turning green as AI-generated tests run" />
              <p className="cap3d"><b data-tests-count="">1,600</b> / 1,600 endpoints passing</p>
            </div>
            <canvas className="scene3d mig3d" data-scene="migrate" role="img" aria-label="650 tables moving from a messy Zend pile into an ordered Laravel structure" />
          </article>
        </div>
        <p className="other"><b>Also:</b> {alsoShipped}</p>
      </div>
    </section>
  );
}

export function Clients() {
  const cards = HOME_CLIENTS.map((slug) => clientCards.find((c) => c.slug === slug)).filter((c) => !!c);
  return (
    <section id="clients" aria-labelledby="clients-h">
      <div className="wrap">
        <div className="label">Shipped for clients</div>
        <h2 id="clients-h" className="rv">Live products with my backend behind them.</h2>
        <p className="lead">Built while employed or freelancing, in production across Saudi Arabia and Egypt.</p>
        <div className="rv clients">
          {cards.map((c) => (
            <Link key={c.slug} href={`/projects/${c.slug}/`}>
              <b>{c.name}</b><span>{c.blurb}</span><i>{c.label}</i>
            </Link>
          ))}
        </div>
        <Link className="more" href="/projects/">See all {projects.length} case studies →</Link>
      </div>
    </section>
  );
}

export function How() {
  return (
    <section id="how" aria-labelledby="how-h">
      <div className="wrap">
        <div className="label">How I work</div>
        <h2 id="how-h" className="rv">The forward-deployed loop.</h2>
        <ol className="steps">
          {steps.map((s) => (
            <li className="rv step" key={s.n}><div className="n">{s.n}</div><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
        <canvas className="scene3d pipe3d" data-scene="pipeline" role="img" aria-label="A request travelling client → Nginx → Laravel → Redis or database and back; Laravel scales out as traffic grows" />
        <p className="cap3d">Scroll to add traffic — Laravel scales out, Redis answers the hot reads, the database only sees the misses.</p>
      </div>
    </section>
  );
}

export function Integrations() {
  return (
    <section id="integrations" aria-labelledby="int-h">
      <div className="wrap">
        <div className="label">Integrations</div>
        <h2 id="int-h" className="rv">Most of forward-deployed work is connecting to what&apos;s already there.</h2>
        <p className="lead">Banks, payment gateways, shipping and messaging — integrated in production across Saudi Arabia and Egypt.</p>
        <canvas className="scene3d graph3d" data-scene="graph" role="img" aria-label="Diagram: one core system connected to banks, payment gateways, shipping APIs and messaging" />
        <div className="rv integr">
          {integrations.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" className="story" aria-labelledby="story-h">
      <div className="wrap">
        <div>
          <div className="label">Story</div>
          <h2 id="story-h" className="rv">{story.heading}</h2>
          <canvas className="scene3d shelf3d" data-scene="shelves" role="img" aria-label="Warehouse shelves whose boxes light up as the story moves through the years" />
          <ul className="timeline" data-timeline="">
            {story.timeline.map((t) => <li key={t.when + t.what}><b>{t.when}</b>{t.what}</li>)}
          </ul>
        </div>
        <div>
          {story.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <p><Link href="/forward-deployed-engineer/">What a Forward Deployed Engineer does →</Link> · <Link href="/about/">Full profile →</Link></p>
          <dl className="rv facts">
            {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
          <div className="creds">
            <div>
              <h3>Education</h3>
              <p style={{ margin: 0 }}>{education.degree}<br /><span className="muted">{education.school} · {education.year}</span></p>
            </div>
            <div>
              <h3>Certifications</h3>
              <ul>{certifications.map((c) => <li key={c.name}>{c.name} <span>· {c.issuer} {c.year}</span></li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="xp-h">
      <div className="wrap">
        <div className="label">Experience</div>
        <h2 id="xp-h" className="rv">Where I&apos;ve shipped.</h2>
        <ol className="xp">
          {experience.map((r) => (
            <li className="rv xp-row" key={r.when + r.company}>
              <div className="when">{r.when}</div>
              <div>
                <h3>{r.title}</h3><span className="co">{r.company}</span>
                <p>{r.summary}</p>
                <Tags items={r.tags} />
              </div>
              <div className="where">{r.where}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Toolbox() {
  return (
    <section id="toolbox" aria-labelledby="tools-h">
      <div className="wrap">
        <div className="label">Toolbox</div>
        <h2 id="tools-h" className="rv">Whatever the problem needs.</h2>
        <div className="rv tools">
          {toolbox.map((g) => (
            <div key={g.title}><h3>{g.title}</h3><ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
          ))}
        </div>
        <p className="practices"><b>Practices:</b> {practices.join(" · ")}<br /><b>Domains:</b> {domains.join(" · ")}</p>
        <h3 className="label" style={{ marginTop: 48 }}>Open source</h3>
        <div className="rv oss" style={{ marginTop: 14 }}>
          {openSource.map((o) => (
            <a key={o.name} href={o.url} target="_blank" rel="noopener noreferrer"><b>{o.name}</b>{o.text}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

const PICKS = ["live-tracking-system-design", "last-seen-system-design", "ai-workflow-automation"];

export function Writing() {
  const posts = PICKS.map((s) => blogPosts.find((p) => p.slug === s)).filter((p) => !!p);
  return (
    <section id="writing" aria-labelledby="writing-h">
      <div className="wrap">
        <div className="label">Writing</div>
        <h2 id="writing-h" className="rv">Notes from building real systems.</h2>
        <div className="posts">
          {posts.map((p) => (
            <article className="rv post" key={p.slug}>
              <div className="meta">{p.category} · {p.readTime}</div>
              <h3><Link href={`/blog/${p.slug}/`}>{cleanTitle(p.title)}</Link></h3>
              <p>{p.summary}</p>
              <span className="go" aria-hidden="true">Read →</span>
            </article>
          ))}
        </div>
        <Link className="more" href="/blog/">All {blogPosts.length} articles →</Link>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="label">Quick answers</div>
        <h2 id="faq-h" className="rv">What recruiters usually ask.</h2>
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id="contact" className="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="label">Contact</div>
        <H id="contact-h" className={headingLevel === 1 ? "contact-h1" : "rv"}>Hiring a Senior Backend or Forward Deployed Engineer?</H>
        <p className="lead">I&apos;m open to full-time roles: remote, or on-site in KSA, UAE or Qatar. Available in 15 days.</p>
        <div className="cta">
          <a className="btn primary" href={`mailto:${site.email}`}>Email me</a>
          <a className="btn" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <CvLink className="btn" />
        </div>
        <ul className="row">
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
          <li><a href={site.github} target="_blank" rel="me noopener noreferrer">GitHub · kamalsroor1</a></li>
          <li><a href={site.linkedin} target="_blank" rel="me noopener noreferrer">LinkedIn · kamal-sroor</a></li>
          <li><span>{site.location.city}, {site.location.country} · {site.location.timezone}</span></li>
        </ul>
      </div>
    </section>
  );
}

export function NameWall() {
  return (
    <div className="namewall" aria-hidden="true">
      <canvas className="scene3d name3d" data-scene="name" />
    </div>
  );
}
