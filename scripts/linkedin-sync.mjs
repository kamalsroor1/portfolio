#!/usr/bin/env node
/**
 * Refreshes data/linkedin-posts.json with the owner's latest LinkedIn posts.
 *
 *   FIRECRAWL_API_KEY=fc-… node scripts/linkedin-sync.mjs   fetch from LinkedIn (Firecrawl → harvestapi)
 *   node scripts/linkedin-sync.mjs --from posts.json          import posts from a local file instead
 *
 * Runs in CI before every build (see .github/workflows/deploy.yml). It never fails the build:
 * with no key, or if the request fails, the committed data file is left as it is.
 *
 * Post images are downloaded to public/images/linkedin/<id>.webp because the site's CSP only
 * allows same-origin images, and LinkedIn's media URLs expire.
 * Only the owner's own explanatory posts are kept: reposts, quote-shares, posts that tag someone,
 * short comments and job-seeking posts are skipped. To hide any other post, add its id to
 * "hidden" in data/linkedin-posts.json.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_FILE = join(ROOT, "data/linkedin-posts.json");
const IMG_DIR = join(ROOT, "public/images/linkedin");
const PROFILE = "kamal-sroor";
const MAX_POSTS = 60;
const MIN_CHARS = 200; // shorter items are usually one-line comments on someone else's post
// Only explanatory posts belong on the site: skip job-seeking / open-to-work posts.
const JOB_POST = /#OpenToWork|open to work|متاح للتوظيف|لاي أوف|lay ?off|بدور (دلوقتي )?على (فرصة|شغل|بداية|Senior)|looking for (a )?(new )?(role|job|opportunit)/i;

const args = process.argv.slice(2);
const fromFile = args.includes("--from") ? args[args.indexOf("--from") + 1] : null;

const log = (...m) => console.log("[linkedin-sync]", ...m);

function loadExisting() {
  if (!existsSync(DATA_FILE)) return { hidden: [], posts: [] };
  return JSON.parse(readFileSync(DATA_FILE, "utf8"));
}

async function fetchFromFirecrawl(key) {
  const res = await fetch("https://api.firecrawl.dev/v2/scrape", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      alexandria: { provider: "harvestapi", capability: "linkedin/profile-posts", options: { profilePublicIdentifier: PROFILE } },
      timeout: 120000,
    }),
    signal: AbortSignal.timeout(150000),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${JSON.stringify(body)?.slice(0, 300)}`);
  const call = body?.data?.alexandria?.[0];
  if (call?.error) throw new Error(`provider error: ${JSON.stringify(call.error).slice(0, 300)}`);
  const elements = call?.data?.elements;
  if (!Array.isArray(elements)) throw new Error("unexpected response shape (no data.alexandria[0].data.elements)");
  return elements;
}

/** Accepts a raw harvestapi element or an already-flat {id, date, text, img, likes, comments}. */
function normalize(el) {
  const raw = "content" in el;
  if (raw && (el.repostedBy || el.author?.publicIdentifier !== PROFILE)) return null;
  // Quote-shares and replies that tag someone else read as comments on another post, not explanations.
  if (raw && (el.repost || el.repostId || el.contentAttributes?.some((a) => /MENTION/i.test(a.type ?? "")))) return null;
  const text = String(raw ? el.content ?? "" : el.text ?? "")
    .replace(/\r/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const date = raw ? el.postedAt?.date : el.date;
  if (!/^\d{10,25}$/.test(String(el.id ?? "")) || !date || text.length < MIN_CHARS || JOB_POST.test(text)) return null;
  return {
    id: String(el.id),
    url: `https://www.linkedin.com/feed/update/urn:li:activity:${el.id}/`,
    date: new Date(date).toISOString(),
    text,
    imgSrc: raw ? el.postImages?.[0]?.url ?? null : el.img ?? null,
    likes: Number(raw ? el.engagement?.likes : el.likes) || 0,
    comments: Number(raw ? el.engagement?.comments : el.comments) || 0,
  };
}

let sharp; // loaded lazily in main() so a missing optional dependency can never crash the build

async function localizeImage(post) {
  const file = join(IMG_DIR, `${post.id}.webp`);
  try {
    if (!existsSync(file)) {
      if (!post.imgSrc) return null;
      const res = await fetch(post.imgSrc, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await sharp(buf).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 72 }).toFile(file);
    }
    const { width, height } = await sharp(file).metadata();
    return { src: `/images/linkedin/${post.id}.webp`, width, height };
  } catch (e) {
    log(`image for ${post.id} skipped: ${e.message}`);
    return null;
  }
}

async function main() {
  sharp = (await import("sharp")).default;
  const existing = loadExisting();
  let incoming;
  if (fromFile) {
    incoming = JSON.parse(readFileSync(fromFile, "utf8"));
  } else if (process.env.FIRECRAWL_API_KEY) {
    try {
      incoming = await fetchFromFirecrawl(process.env.FIRECRAWL_API_KEY);
    } catch (e) {
      log(`fetch failed, keeping committed posts: ${e.message}`);
      return;
    }
  } else {
    log("FIRECRAWL_API_KEY not set, keeping committed posts");
    return;
  }

  const fresh = incoming.map(normalize).filter(Boolean);
  log(`received ${incoming.length} items, ${fresh.length} usable posts`);
  if (!fresh.length) return;

  // Merge: refreshed posts replace their old copy; older posts stay until they fall past MAX_POSTS.
  const byId = new Map(existing.posts.map((p) => [p.id, p]));
  for (const p of fresh) byId.set(p.id, { ...byId.get(p.id), ...p });
  const hidden = new Set(existing.hidden ?? []);
  const posts = [...byId.values()]
    .filter((p) => !hidden.has(p.id) && !JOB_POST.test(p.text))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, MAX_POSTS);

  mkdirSync(IMG_DIR, { recursive: true });
  for (const p of posts) {
    p.image = (await localizeImage(p)) ?? p.image ?? null;
    delete p.imgSrc;
  }

  // Drop images that no longer belong to a listed post.
  const keep = new Set(posts.map((p) => `${p.id}.webp`));
  for (const f of readdirSync(IMG_DIR)) if (!keep.has(f)) unlinkSync(join(IMG_DIR, f));

  const out = { updatedAt: new Date().toISOString(), profile: `https://www.linkedin.com/in/${PROFILE}/`, hidden: [...hidden], posts };
  writeFileSync(DATA_FILE, JSON.stringify(out, null, 2) + "\n");
  log(`wrote ${posts.length} posts`);
}

main().catch((e) => {
  // Never break the deploy over the LinkedIn feed.
  log(`unexpected error, keeping committed posts: ${e.stack ?? e}`);
});
