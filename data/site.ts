/**
 * Profile, links and contact details used across the site, SEO metadata and JSON-LD.
 * Facts follow ~/projects/cv/data/cv.yaml (source of truth) and CONTENT_FDE_DRAFT.md.
 */
export const site = {
  url: "https://kamal-sroor.online",
  name: "Kamal Sroor",
  fullName: "Kamal Salah Sroor",
  jobTitle: "Senior Backend & Forward Deployed Engineer",
  tagline: "Senior Backend & Forward Deployed Engineer",
  title: "Kamal Sroor — Senior Backend & Forward Deployed Engineer",
  description:
    "Senior Backend & Forward Deployed Engineer in Cairo. 7+ years building Laravel and FastAPI backends for companies in Egypt and Saudi Arabia, and now AI agents in production.",
  location: { city: "Cairo", country: "Egypt", countryCode: "EG", timezone: "UTC+2" },
  email: "kamal.s.sroor@gmail.com",
  phone: "+20 101 231 6954",
  whatsapp: "https://wa.me/201012316954",
  github: "https://github.com/kamalsroor1",
  githubOld: "https://github.com/kamalsroor",
  linkedin: "https://www.linkedin.com/in/kamal-sroor/",
  cvUrl: "/cv/Kamal-Sroor-CV.pdf",
  status: "Available in 15 days · Remote or KSA / UAE / Qatar",
} as const;

export const hero = {
  headline: ["I ship software", "inside", "real businesses."] as const,
  sub: "I've spent 7+ years building backends for companies in Egypt and Saudi Arabia, from e-commerce and SaaS platforms to ERPs, and now AI agents in production. I start by sitting with the people who use the system. Then I build it, deploy it, and stay until it works.",
  role: "Senior Backend & Forward Deployed Engineer · Laravel · FastAPI · AI agents",
  quote: "I worked in a warehouse before I wrote production code. I've seen what one wrong stock number costs.",
};

/** Static numbers — no animated counters (REMOVE list). */
export const proof = [
  { value: "7+ yrs", label: "shipping backends to production" },
  { value: "10+", label: "companies where I built a custom ERP with the owners" },
  { value: "650+ tables", label: "legacy monolith migrated to Laravel" },
  { value: "30 → <10 min", label: "per consultation write-up, with an AI agent I built" },
];

export const story = {
  heading: "Building websites since I was 10",
  paragraphs: [
    "I built my first website at 10: a vBulletin forum, then Blogger sites, then sign-up sites for online games. I didn't know it was called programming. I just wanted it to work.",
    "For a while I drifted into Photoshop and video editing, then came back to code. In 2017 I worked in a warehouse, counting stock and fixing inventory. Small mistakes in the numbers turned into big problems there. That's where I learned that software is something people live with every day, not just code.",
    "Since 2019 I've been a backend engineer for companies in Egypt and Saudi Arabia. What I like most happens outside the editor: sitting with the people who use the system, finding what actually hurts, and shipping the fix where they work. That is what a Forward Deployed Engineer does, and it's the role I want next.",
  ],
  timeline: [
    { when: "age 10", what: "Forums & first websites" },
    { when: "—", what: "Design & video editing" },
    { when: "2017", what: "Warehouse work" },
    { when: "2019", what: "Backend engineer" },
    { when: "2026", what: "AI agents · Forward deployed" },
  ],
};

export const facts = [
  { label: "Nationality", value: "Egyptian" },
  { label: "Based in", value: "Cairo, Egypt · UTC+2" },
  { label: "Availability", value: "In 15 days · full-time" },
  { label: "Work", value: "Remote or relocate (KSA · UAE · Qatar)" },
  { label: "Languages", value: "Arabic (native) · English (advanced)" },
  { label: "Experience", value: "7+ years in production" },
];

export const education = {
  degree: "B.Sc. Management Information Systems",
  school: "New Cairo Academy",
  year: "2024",
};

export const certifications = [
  { name: "Docker & CI/CD", issuer: "Udemy", year: "2024" },
  { name: "Advanced PHP Optimization", issuer: "Udemy", year: "2022" },
  { name: "Laravel Certification", issuer: "Laracasts", year: "2019" },
];

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#how", label: "How I work" },
  { href: "/#integrations", label: "Integrations" },
  { href: "/#story", label: "Story" },
  { href: "/#experience", label: "Experience" },
  { href: "/blog/", label: "Writing" },
  { href: "/posts/", label: "Posts" },
  { href: "/#contact", label: "Contact" },
];
