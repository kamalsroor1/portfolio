import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Contact } from "@/components/fde/HomeSections";

export const metadata: Metadata = pageMeta({
  title: "Contact — hire a Forward Deployed Engineer",
  description: "Contact Kamal Sroor by email, WhatsApp or LinkedIn. Open to full-time Forward Deployed / Solutions Engineer roles — remote, or on-site in KSA, UAE or Qatar.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <main id="main" className="fde">
      <Contact headingLevel={1} />
    </main>
  );
}
