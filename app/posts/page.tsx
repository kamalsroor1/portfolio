import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { linkedinPosts, linkedinUpdatedAt, postDate } from "@/data/linkedin";
import { pageMeta } from "@/lib/seo";
import { LinkedInCard } from "@/components/fde/LinkedInPosts";

export const metadata: Metadata = pageMeta({
  title: "LinkedIn posts — backend and AI engineering notes",
  description: "Kamal Sroor's recent LinkedIn posts on backend engineering, AI agents, RAG, evals and forward-deployed work, in Arabic and English.",
  path: "/posts/",
  og: "page-posts",
});

export default function PostsPage() {
  return (
    <main id="main" className="wrap" style={{ paddingBottom: 96 }}>
      <div className="page-top">
        <Link className="back" href="/">← Home</Link>
        <div className="label" style={{ marginTop: 18 }}>On LinkedIn</div>
        <h1>Short notes on backend and AI engineering.</h1>
        <p className="lead">
          {linkedinPosts.length} recent posts, in Arabic and English.{" "}
          {linkedinUpdatedAt && <>Updated {postDate(linkedinUpdatedAt)}. </>}
          <a href={site.linkedin} target="_blank" rel="me noopener noreferrer">Follow on LinkedIn ↗</a>
        </p>
      </div>
      <div className="li-list">
        {linkedinPosts.map((p) => <LinkedInCard key={p.id} post={p} full />)}
      </div>
    </main>
  );
}
