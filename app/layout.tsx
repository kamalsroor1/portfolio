import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { JsonLd, OG_IMAGE, abs, personLd, websiteLd } from "@/lib/seo";
import { SiteNav } from "@/components/fde/SiteNav";
import { SiteFooter } from "@/components/fde/SiteFooter";
import { ChatWidget } from "@/components/fde/ChatWidget";
import { Enhancements } from "@/components/fde/Enhancements";
import { VisitorTracker } from "@/components/ui/VisitorTracker";
import { trackerScript } from "@/lib/notify";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jetbrains", display: "swap", preload: false });
const serif = Fraunces({ subsets: ["latin"], weight: ["500"], style: ["italic"], variable: "--font-fraunces", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Search Console ownership (public token, safe to ship).
  verification: { google: "28oyfKA7ymuXr1IFBL_a7g204T97X3r0Pi-iNYYddw0" },
  authors: [{ name: site.name, url: abs("/") }],
  creator: site.name,
  keywords: [
    "Kamal Sroor", "Senior Backend Engineer", "Forward Deployed Engineer", "Solutions Engineer", "Backend Engineer", "AI Engineer",
    "Laravel", "FastAPI", "NestJS", "AI agents", "RAG", "ERP", "Cairo", "Egypt", "Saudi Arabia",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" }, { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "profile",
    url: abs("/"),
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/*
 * Runs before first paint: marks JS + WebGL support (cheap check — creating a real context here
 * costs seconds on slow phones; the 3D engine removes the class later if a context can't be made; Save-Data skips the 3D), starts the
 * scroll reveals without waiting for React (hydration is deferred, see scripts/lazy-hydration-adapter.mjs),
 * and decides how long the boot loader stays.
 * The loader only ever covers HTML that is already rendered; CSS alone removes it by ~1.5 s even
 * if this script fails. Shown once per browser session.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');
var sd=navigator.connection&&navigator.connection.saveData;if(window.WebGLRenderingContext&&!sd)d.classList.add('webgl');
document.addEventListener('DOMContentLoaded',function(){var r=document.querySelectorAll('.rv');if(!window.IntersectionObserver){r.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});r.forEach(function(e){io.observe(e)})});
try{if(sessionStorage.getItem('ks-booted')){d.classList.add('booted');return}sessionStorage.setItem('ks-booted','1')}catch(e){}
var t0=Date.now(),done=function(){d.classList.add('boot-done')},go=function(){setTimeout(done,Math.max(0,400-(Date.now()-t0)))};
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){requestAnimationFrame(go)})}else{addEventListener('DOMContentLoaded',go)}
setTimeout(done,1500)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script dangerouslySetInnerHTML={{ __html: trackerScript }} />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [personLd, websiteLd] }} />
      </head>
      <body>
        <div className="boot" aria-hidden="true">
          <div className="boot-in">
            <div className="boot-mark">KS</div>
            <div className="boot-name">{site.name}</div>
            <div className="boot-role">{site.jobTitle}</div>
            <div className="boot-bar"><i /></div>
          </div>
        </div>
        <SiteNav />
        {children}
        <SiteFooter />
        <ChatWidget />
        <canvas className="bg3d" data-scene="bg" aria-hidden="true" />
        <canvas className="cvcard" data-scene="cvcard" aria-hidden="true" />
        <Enhancements />
        <VisitorTracker />
      </body>
    </html>
  );
}
