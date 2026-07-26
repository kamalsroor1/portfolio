import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Blog & Technical Insights",
  description:
    "Technical articles and practical guides on Python 3.12, FastAPI microservices, PostgreSQL database performance tuning, AI Workflows, and Laravel architectures by Kamal Salah Sroor.",
  alternates: {
    canonical: "https://kamal-sroor.online/blog",
  },
  openGraph: {
    title: "Engineering Blog & Technical Insights — Kamal Salah Sroor",
    description:
      "Technical articles on Python 3.12, FastAPI microservices, PostgreSQL database performance tuning, and AI Workflows.",
    url: "https://kamal-sroor.online/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
