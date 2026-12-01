/**
 * Build adapter (next.config `adapterPath`): runs after `next build` has written the static export
 * to `out/`, so it also runs in CI's plain `npx next build --webpack`.
 *
 * Why: every page is fully server-rendered HTML, but React/Next hydration (~420 KB of JS) costs
 * ~1 s of main-thread time on a mid-range phone. That is all of the mobile Total Blocking Time.
 * So the Next bootstrap scripts are not run on load; they start on the visitor's first
 * interaction (pointer, touch, key, scroll, focus) or, failing that, a few seconds after `load`
 * when the page is idle. Content, links, the loader and scroll reveals work without them.
 *
 * Clicks on JS-driven controls (`button`, `[data-replay]`) made before hydration finishes are held
 * and replayed once React is ready (`window.__ksOnHydrated`, called from `Enhancements`).
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const IDLE_FALLBACK_MS = 4000;

const SCRIPT_RE = /<script src="(\/_next\/static\/chunks\/[^"]+\.js)"(?: id="([^"]+)")? async=""><\/script>/g;

function loader(scripts) {
  const list = JSON.stringify(scripts);
  // go: inject Next's scripts once. hold: park clicks on JS-driven controls until React is ready.
  // release: stop parking clicks (hydrated, a script failed, or 10 s passed) so a failed load can
  // never leave buttons dead; on a failed chunk (e.g. stale HTML after a deploy) reload once.
  // The replayed click waits until React has attached props to that button (page content can
  // hydrate a little after the layout), for at most 3 s.
  return `<script>(function(){var S=${list},w=window,d=document,on=0,held=null,E=["pointerdown","pointermove","keydown","touchstart","scroll","wheel","focusin"];
function release(){d.removeEventListener("click",hold,true);if(held)held.removeAttribute("aria-busy")}
function fail(){release();try{if(!sessionStorage.getItem("ks-reload")){sessionStorage.setItem("ks-reload","1");location.reload()}}catch(e){}}
function go(e){if(on)return;on=1;if(e&&e.type)w.__ksInteracted=1;E.forEach(function(e){removeEventListener(e,go,true)});S.forEach(function(s){var e=d.createElement("script");e.src=s[0];e.async=true;if(s[1])e.id=s[1];e.onerror=fail;d.head.appendChild(e)});setTimeout(release,10000)}
function hold(e){var t=e.target&&e.target.closest&&e.target.closest("button,[data-replay]");if(!t)return;e.preventDefault();e.stopImmediatePropagation();if(held)held.removeAttribute("aria-busy");held=t;t.setAttribute("aria-busy","true");go()}
d.addEventListener("click",hold,true);
w.__ksOnHydrated=function(){release();var t=held,n=0;held=null;if(!t)return;(function tick(){if(!d.contains(t))return;if(Object.keys(t).some(function(k){return k.indexOf("__reactProps")===0})||++n>60)t.click();else setTimeout(tick,50)})()};
E.forEach(function(e){addEventListener(e,go,{capture:true,passive:true})});
function later(){setTimeout(function(){w.requestIdleCallback?w.requestIdleCallback(go,{timeout:2000}):go()},${IDLE_FALLBACK_MS})}
if(d.readyState==="complete")later();else addEventListener("load",later)})();</script>`;
}

async function htmlFiles(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "_next") out.push(...(await htmlFiles(p)));
    } else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

/** @type {import('next').NextAdapter} */
const adapter = {
  name: "lazy-hydration",
  async onBuildComplete({ projectDir, config }) {
    if (config.output !== "export") return;
    const outDir = path.join(projectDir, "out");
    let changed = 0;
    for (const file of await htmlFiles(outDir)) {
      const html = await fs.readFile(file, "utf8");
      const scripts = [];
      let first = -1;
      const stripped = html.replace(SCRIPT_RE, (m, src, id, offset) => {
        if (first < 0) first = offset;
        scripts.push(id ? [src, id] : [src]);
        return "";
      });
      // Fail the build instead of silently shipping half-deferred pages if Next changes its markup.
      const leftover = stripped.match(/<script[^>]*src="\/_next\/[^"]*"[^>]*>/g)?.filter((s) => !/noModule/i.test(s));
      if (leftover?.length) throw new Error(`lazy-hydration: unmatched Next script tag in ${file}: ${leftover[0]}`);
      if (!scripts.length) {
        if (html.includes("self.__next_f")) throw new Error(`lazy-hydration: no Next scripts found in ${file}`);
        continue;
      }
      const next = stripped.slice(0, first) + loader(scripts) + stripped.slice(first);
      await fs.writeFile(file, next);
      changed++;
    }
    console.log(`  lazy-hydration: deferred Next bootstrap scripts in ${changed} HTML files`);
  },
};

export default adapter;
