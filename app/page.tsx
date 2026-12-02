import type { Metadata } from "next";
import { site, faq } from "@/data/site";
import { JsonLd, abs, pageMeta } from "@/lib/seo";
import { LinkedInSection } from "@/components/fde/LinkedInPosts";
import { Hero, Proof, Work, Clients, How, Integrations, Story, Experience, Toolbox, Writing, Faq, Contact, NameWall } from "@/components/fde/HomeSections";

export const metadata: Metadata = pageMeta({ title: site.title, description: site.description, path: "/", absoluteTitle: true });

export default function Home() {
  return (
    <main id="main" className="fde">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${abs("/")}#faq`,
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${abs("/")}#profile`,
          url: abs("/"),
          name: site.title,
          mainEntity: { "@id": `${site.url}/#person` },
          isPartOf: { "@id": `${site.url}/#website` },
        }}
      />
      <Hero />
      <Proof />
      <Work />
      <Clients />
      <How />
      <Integrations />
      <Story />
      <Experience />
      <Toolbox />
      <Writing />
      <LinkedInSection />
      <Faq />
      <Contact />
      <NameWall />
    </main>
  );
}
