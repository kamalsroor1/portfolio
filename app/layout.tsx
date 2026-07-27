import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { VisitorTracker } from "@/components/ui/VisitorTracker";

const siteUrl = "https://kamal-sroor.online";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kamal Salah Sroor — Senior Full-Stack & Backend Engineer",
    template: "%s | Kamal Salah Sroor",
  },
  description:
    "Senior Full-Stack & Backend Engineer based in Cairo, Egypt. 6+ years specializing in Python 3.12, FastAPI, PostgreSQL database optimization, AI Agents, and high-concurrency SaaS architectures.",
  keywords: [
    "Kamal Salah Sroor",
    "Kamal Sroor",
    "Backend Engineer",
    "Senior Full-Stack Developer",
    "Python Developer Cairo",
    "FastAPI Expert",
    "PostgreSQL Database Optimization",
    "Laravel Specialist",
    "AI Agent Engineer",
    "RAG Architecture",
    "SaaS Backend Architect",
    "Egypt Software Engineer",
  ],
  authors: [{ name: "Kamal Salah Sroor", url: siteUrl }],
  creator: "Kamal Salah Sroor",
  publisher: "Kamal Salah Sroor",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Kamal Salah Sroor — Senior Full-Stack & Backend Engineer",
    description:
      "Senior Full-Stack & Backend Engineer portfolio. Explore SaaS architectures, PostgreSQL performance tuning, and Python AI Agent integrations.",
    siteName: "Kamal Salah Sroor Portfolio",
    images: [
      {
        url: "/images/myimage.png",
        width: 1200,
        height: 630,
        alt: "Kamal Salah Sroor — Senior Full-Stack & Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamal Salah Sroor — Senior Full-Stack & Backend Engineer",
    description:
      "Senior Full-Stack & Backend Engineer portfolio. Explore SaaS architectures, PostgreSQL performance tuning, and Python AI Agent integrations.",
    images: ["/images/myimage.png"],
    creator: "@kamalsroor1",
  },
};

export const viewport: Viewport = {
  themeColor: "#7c3aed",
  width: "device-width",
  initialScale: 1,
};

// JSON-LD Person & Professional Service Schema
const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Kamal Salah Sroor",
      alternateName: "Kamal Sroor",
      jobTitle: "Senior Full-Stack & Backend Engineer",
      description:
        "Senior Full-Stack & Backend Engineer with 6+ years of experience in Python, FastAPI, PostgreSQL optimization, and AI Agent workflows.",
      url: siteUrl,
      sameAs: [
        "https://github.com/kamalsroor1",
        "https://github.com/kamalsroor",
        "https://www.linkedin.com/in/kamal-sroor/",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "Egypt",
      },
      knowsAbout: [
        "Python 3.12",
        "FastAPI",
        "PostgreSQL Optimization",
        "Redis Distributed Caching",
        "Laravel",
        "AI Agents & RAG",
        "React & Next.js",
        "Multi-tenant SaaS Architecture",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Kamal Salah Sroor Portfolio",
      description: "Official Portfolio & Engineering Case Studies of Kamal Salah Sroor",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body>
        <VisitorTracker />
        <ScrollProgressBar />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
