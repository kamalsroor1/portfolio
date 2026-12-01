/**
 * Privacy-friendly analytics + owner pings. The browser only talks to our own `/notify.php`
 * (public/notify.php): it stores the event for the /stats.php dashboard and, for a session's
 * first page view or a CV open, pings Telegram. No cookies, no third-party scripts, no secret in the bundle.
 *
 * The first page view and every link click (CV, WhatsApp, email, LinkedIn, GitHub, posts…) are sent by
 * `trackerScript`, inlined in the root layout. It must not wait for React: the site hydrates lazily
 * (scripts/lazy-hydration-adapter.mjs), so a visitor's first click would otherwise be lost.
 * React only reports client-side route changes and the chat opening, through `track()`.
 */
export type TrackType = "pageview" | "cv" | "click" | "chat";

export type TrackData = { path?: string; label?: string; target?: string; first?: boolean };

declare global {
  interface Window {
    __ksTrack?: (event: Record<string, unknown>) => void;
  }
}

export function track(type: TrackType, data: TrackData = {}): void {
  if (typeof window === "undefined") return;
  window.__ksTrack?.({ type, ...data });
}

/**
 * Inline tracker (plain ES5). Click labels: email, phone, linkedin, linkedin-post, whatsapp, github,
 * external; a `data-track="name"` attribute overrides the label, `data-cv-link` marks a CV link.
 */
export const trackerScript = `(function(){var w=window,d=document,l=location,n=navigator,p0=l.pathname;if(/^(localhost|127\\.0\\.0\\.1)$/.test(l.hostname))return;
function send(o){try{o.path=o.path||l.pathname;o.mobile=/mobile|iphone|ipad|android/i.test(n.userAgent);o.lang=n.language;var b=JSON.stringify(o);
if(n.sendBeacon&&n.sendBeacon("/notify.php",new Blob([b],{type:"text/plain"})))return;fetch("/notify.php",{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain"}}).catch(function(){})}catch(e){}}
w.__ksTrack=send;
function ref(){try{var u=new URLSearchParams(l.search).get("utm_source");if(u)return u.slice(0,60);if(!d.referrer)return"";var h=new URL(d.referrer).hostname;return h===l.hostname?"":h}catch(e){return""}}
var first=false;try{first=!sessionStorage.getItem("visit_notified");if(first)sessionStorage.setItem("visit_notified","1")}catch(e){}
function pv(){send({type:"pageview",path:p0,first:first,ref:ref()})}
function later(){w.requestIdleCallback?w.requestIdleCallback(pv,{timeout:2000}):setTimeout(pv,300)}
if(d.readyState==="complete")later();else addEventListener("load",later);
function label(a){if(a.dataset.track)return a.dataset.track;var h=a.getAttribute("href")||"";if(h.indexOf("mailto:")===0)return"email";if(h.indexOf("tel:")===0)return"phone";
var u;try{u=new URL(h,l.href)}catch(e){return null}if(u.hostname===l.hostname)return null;
if(/(^|\\.)linkedin\\.com$/.test(u.hostname))return/\\/(posts|feed)\\//.test(u.pathname)?"linkedin-post":"linkedin";
if(u.hostname==="wa.me"||/whatsapp\\.com$/.test(u.hostname))return"whatsapp";if(u.hostname==="github.com")return"github";return"external"}
d.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;
if(a.hasAttribute("data-cv-link")){send({type:"cv"});return}var x=label(a);if(x)send({type:"click",label:x,target:a.href.slice(0,200)})},true)})();`;
