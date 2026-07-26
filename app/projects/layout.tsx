import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Engineering Case Studies",
  description:
    "Explore complete production case studies, multi-tenant SaaS architectures, PostgreSQL query optimization, and Python microservices by Kamal Salah Sroor.",
  alternates: {
    canonical: "https://kamal-sroor.online/projects",
  },
  openGraph: {
    title: "Projects & Engineering Case Studies — Kamal Salah Sroor",
    description:
      "Explore complete production case studies, multi-tenant SaaS architectures, PostgreSQL query optimization, and Python microservices.",
    url: "https://kamal-sroor.online/projects",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
