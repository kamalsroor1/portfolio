import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Contact } from "@/components/fde/HomeSections";

export const metadata: Metadata = pageMeta({
  title: "Contact — hire a Senior Backend & Forward Deployed Engineer",
  description: "Contact Kamal Sroor by email, WhatsApp or LinkedIn. Open to full-time Senior Backend and Forward Deployed Engineer roles, remote or on-site in KSA, UAE or Qatar. Available in 15 days.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <main id="main" className="fde">
      <Contact headingLevel={1} />
    </main>
  );
}
