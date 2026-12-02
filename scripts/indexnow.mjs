#!/usr/bin/env node
/**
 * Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver…) that the site changed, right after a deploy.
 * Bing's index feeds ChatGPT search and Copilot, so new pages show up there sooner.
 *
 *   node scripts/indexnow.mjs [out/sitemap.xml]
 *
 * The key is public by design: it must be served at https://kamal-sroor.online/<key>.txt (public/<key>.txt).
 * Never fails the deploy.
 */
import { readFileSync } from "node:fs";

const HOST = "kamal-sroor.online";
const KEY = "46c625c5f4bedcfcedbf957401ec4bb6";

try {
  const xml = readFileSync(process.argv[2] ?? "out/sitemap.xml", "utf8");
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).concat(`https://${HOST}/llms.txt`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(30000),
  });
  // 200/202 = accepted; 403 = key file not reachable yet; 422 = URLs don't match the host
  console.log(`[indexnow] submitted ${urlList.length} URLs → HTTP ${res.status}`);
} catch (e) {
  console.log(`[indexnow] skipped: ${e.message}`);
}
