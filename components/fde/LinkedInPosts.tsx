/* LinkedIn posts: a short strip on the home page and the full list on /posts/. Server-rendered from data/linkedin-posts.json. */
import Link from "next/link";
import { site } from "@/data/site";
import { linkedinPosts, isArabic, postBody, postDate, type LinkedInPost } from "@/data/linkedin";

/** First paragraphs (at least ~220 chars) as a teaser; the rest goes behind "Read the rest". */
function splitTeaser(body: string): [string, string] {
  const paras = body.split(/\n{2,}/);
  let i = 0;
  let len = 0;
  while (i < paras.length && (i === 0 || len < 220)) len += paras[i++].length;
  return [paras.slice(0, i).join("\n\n"), paras.slice(i).join("\n\n")];
}

export function LinkedInCard({ post, full = false }: { post: LinkedInPost; full?: boolean }) {
  const body = postBody(post.text);
  const ar = isArabic(body);
  const dir = ar ? "rtl" : "ltr";
  const lang = ar ? "ar" : "en";
  if (full) {
    const [teaser, rest] = splitTeaser(body);
    return (
      <article className="post li-post full">
        <div className="meta">
          <time dateTime={post.date}>{postDate(post.date)}</time>
          {post.likes > 0 && <span> · {post.likes} {post.likes === 1 ? "reaction" : "reactions"}</span>}
        </div>
        <p className="li-text" dir={dir} lang={lang}>{teaser}</p>
        {(rest || post.image) && (
          <details className="li-more">
            <summary dir={dir} lang={lang}>{ar ? "اقرأ الباقي" : "Read the rest"}</summary>
            {rest && <p className="li-text" dir={dir} lang={lang}>{rest}</p>}
            {post.image && (
              // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized webp
              <img className="li-img" src={post.image.src} width={post.image.width} height={post.image.height} alt="" loading="lazy" decoding="async" />
            )}
          </details>
        )}
        <a className="go" href={post.url} target="_blank" rel="noopener noreferrer">Open on LinkedIn ↗</a>
      </article>
    );
  }
  return (
    <article className={full ? "post li-post full" : "rv post li-post"}>
      <div className="meta">
        <time dateTime={post.date}>{postDate(post.date)}</time>
        {post.likes > 0 && <span> · {post.likes} {post.likes === 1 ? "reaction" : "reactions"}</span>}
      </div>
      <p className="li-text" dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"}>{body}</p>
      {full && post.image && (
        // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized webp
        <img className="li-img" src={post.image.src} width={post.image.width} height={post.image.height} alt="" loading="lazy" decoding="async" />
      )}
      <a className="go" href={post.url} target="_blank" rel="noopener noreferrer">
        {full ? "Open on LinkedIn ↗" : "Read on LinkedIn ↗"}
      </a>
    </article>
  );
}

const HOME_COUNT = 6;

export function LinkedInSection() {
  if (!linkedinPosts.length) return null;
  return (
    <section id="linkedin" aria-labelledby="li-h">
      <div className="wrap">
        <div className="label">On LinkedIn</div>
        <h2 id="li-h" className="rv">Recent notes on backend and AI engineering.</h2>
        <div className="posts li-posts">
          {linkedinPosts.slice(0, HOME_COUNT).map((p) => <LinkedInCard key={p.id} post={p} />)}
        </div>
        <Link className="more" href="/posts/">All {linkedinPosts.length} posts →</Link>
        <a className="more li-follow" href={site.linkedin} target="_blank" rel="me noopener noreferrer">Follow on LinkedIn ↗</a>
      </div>
    </section>
  );
}
