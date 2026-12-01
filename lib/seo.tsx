import type { Metadata } from "next";
import { site, education } from "@/data/site";

/** Absolute URL with the trailing slash the static export serves (trailingSlash: true). */
export const abs = (path = "/") => {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${p.endsWith("/") ? p : `${p}/`}`;
};

export const OG_IMAGE = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.title };

/** Shared per-page metadata: canonical, Open Graph and Twitter in one place. */
export function pageMeta(opts: { title: string; description: string; path: string; type?: "website" | "article"; publishedTime?: string; absoluteTitle?: boolean }): Metadata {
  const url = abs(opts.path);
  // Search results cut titles at ~60 characters: drop the " · Kamal Sroor" suffix when it would push past that.
  const absolute = opts.absoluteTitle || `${opts.title} · ${site.name}`.length > 60;
  const fullTitle = absolute ? opts.title : `${opts.title} · ${site.name}`;
  return {
    title: absolute ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: opts.type ?? "website",
      url,
      title: fullTitle,
      description: opts.description,
      siteName: site.name,
      locale: "en_US",
      images: [OG_IMAGE],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: opts.description, images: [OG_IMAGE.url] },
  };
}

export const personLd = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  alternateName: site.fullName,
  jobTitle: site.jobTitle,
  description: site.description,
  url: abs("/"),
  image: `${site.url}/images/kamal-842.webp`,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin, site.githubOld],
  address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.countryCode },
  nationality: { "@type": "Country", name: "Egypt" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsLanguage: ["ar", "en"],
  knowsAbout: [
    "Forward deployed engineering", "Backend engineering", "Laravel", "FastAPI", "NestJS", "AI agents", "RAG",
    "OpenAI Realtime API", "Payment gateway integration", "Multi-tenant SaaS", "ERP systems", "Legacy migration",
  ],
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: abs("/"),
  name: site.name,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#person` },
};

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
