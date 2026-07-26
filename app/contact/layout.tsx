import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get In Touch & Hire Me",
  description:
    "Contact Kamal Salah Sroor — Senior Full-Stack & Backend Engineer based in Cairo, Egypt. Available for technical consulting, backend architecture, and high-concurrency SaaS development.",
  alternates: {
    canonical: "https://kamal-sroor.online/contact",
  },
  openGraph: {
    title: "Get In Touch & Hire Me — Kamal Salah Sroor",
    description:
      "Contact Kamal Salah Sroor for technical consulting, backend architecture, and high-concurrency SaaS development.",
    url: "https://kamal-sroor.online/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
