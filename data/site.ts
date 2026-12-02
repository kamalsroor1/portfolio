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
    "Senior Backend & Forward Deployed Engineer in Cairo: 7+ years of Laravel and FastAPI backends for Egypt and Saudi Arabia, now shipping AI agents.",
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

/** The quotable "who is he" answer (About page, Person JSON-LD readers, llms.txt). */
export const aboutIntro =
  "Kamal Salah Sroor (Kamal Sroor) is a Senior Backend & Forward Deployed Engineer based in Cairo, Egypt. He has 7+ years of experience building Laravel and FastAPI backends for companies in Egypt and Saudi Arabia, and now ships AI agents to production. He is available in 15 days for remote roles or relocation to Saudi Arabia, the UAE or Qatar.";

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

/**
 * Recruiter questions, answered in plain sentences. Shown on the home page (#faq), published as FAQPage
 * JSON-LD and in /llms.txt so search engines and AI assistants quote the same facts. Keep in sync with the CV.
 */
export const faq: { q: string; a: string }[] = [
  { q: "Is Kamal Sroor available, and when can he start?", a: "Yes. He is open to full-time roles and can start about 15 days after an offer." },
  { q: "Where is he based? Will he relocate?", a: "He is based in Cairo, Egypt (UTC+2). He works remotely, or can relocate to Saudi Arabia, the UAE or Qatar." },
  { q: "What roles is he looking for?", a: "Senior Backend Engineer and Forward Deployed Engineer roles: building backends and AI features, and working directly with the people who use them." },
  { q: "What is his main tech stack?", a: "Laravel (PHP 8), FastAPI (Python) and NestJS on the backend; Vue and React on the front end; MySQL, PostgreSQL and Redis; Docker, GitHub Actions and Nginx to ship." },
  { q: "What AI systems has he built?", a: "An AI agent for a Saudi healthcare client that transcribes doctor video consultations live (OpenAI Realtime API), drafts the medical report and writes it into the clinic system with tool calls, cutting documentation from about 30 minutes to under 10. Also a RAG chatbot with LangChain and pgvector, and ERP Copilot, an MCP-based assistant that is in progress." },
  { q: "Has he worked with companies in Saudi Arabia?", a: "Yes. Ibtikarat in Riyadh (2023–2025, SaaS and e-commerce platforms at 10k+ daily users), SDC App (2026, a loyalty platform) and Abudiyab Rent A Car. He has integrated Saudi banks and gateways such as Al Rajhi Bank, Riyad Bank, Moyasar, Tap, Tamara and Tabby." },
  { q: "How many years of experience does he have?", a: "7+ years in production since 2019, as a backend engineer and team lead in Egypt and Saudi Arabia, plus custom ERP systems built as a freelancer." },
  { q: "Which languages does he speak?", a: "Arabic (native) and English (advanced)." },
  { q: "How can I contact him or get his CV?", a: "Email kamal.s.sroor@gmail.com or WhatsApp +20 101 231 6954. The CV is at kamal-sroor.online/cv/Kamal-Sroor-CV.pdf." },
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
  { href: "/about/", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/blog/", label: "Writing" },
  { href: "/posts/", label: "Posts" },
  { href: "/#contact", label: "Contact" },
];
