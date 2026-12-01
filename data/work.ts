/** Case studies, the FDE loop, integrations, experience and open source. */

export interface CaseStudy {
  id: "awafi" | "erp" | "ibraa" | "copilot" | "migration";
  /** Shown as a badge, e.g. work that is still being built. */
  status?: string;
  /** Small always-visible flow diagram (text). */
  flow?: { k: string; v: string }[];
  notes?: string[];
  meta: string;
  title: string;
  problem: string;
  built: string;
  builtLabel?: string;
  result?: { value: string; caption: string };
  /** Visible placeholder for an item Kamal still has to confirm. */
  confirm?: string;
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "awafi",
    meta: "Awafi Clinic · Saudi Arabia · 2026 → now",
    title: "An AI agent that writes up doctor consultations",
    problem: "Doctors spent about 30 minutes documenting every video consultation.",
    built:
      "The agent transcribes the consultation live with the OpenAI Realtime API, drafts the medical report, and calls tools that write the record into the clinic's system. I also built a RAG assistant over the clinic's own documents.",
    builtLabel: "What I built",
    result: { value: "30 → <10 min", caption: "per consultation. The doctor now reviews the report instead of writing it." },
    tags: ["Python", "FastAPI", "OpenAI Realtime", "LangChain", "pgvector", "Laravel"],
  },
  {
    id: "erp",
    meta: "Freelance · 2019 → now",
    title: "Custom ERPs for 10+ companies",
    problem:
      "Shipping, warehouses, stock transfers, accounting, manufacturing: operations where off-the-shelf software didn't fit.",
    built:
      "I sat with owners and operations teams, mapped how the work actually runs, and took each system from requirements to production.",
    builtLabel: "What I did",
    confirm: "TODO [CONFIRM]: one headline client example — client type + what changed.",
    tags: ["Laravel", "MySQL", "Vue", "Direct client work"],
  },
  {
    id: "ibraa",
    meta: "Baraa Solutions · 2026 → now",
    title: "Ibraa: an ERP and POS for retail shops",
    problem:
      "Small shops often run sales, stock and cash on paper or Excel, so owners find out about losses late. The first version ran in a real coffee shop before it became a product.",
    built:
      "A multi-tenant SaaS with one database per shop. It has a POS on web, Android and desktop; stock with locked movements; treasury; cashier shifts with blind cash counts; offline mode; Bluetooth receipt printers; and self-signup with a free plan.",
    builtLabel: "What I built",
    confirm: "TODO [CONFIRM]: coffee-shop wording + a number (invoices/day or months live).",
    tags: ["Laravel 13", "Vue 3", "Capacitor", "Electron", "Multi-tenancy", "Playwright"],
  },
  {
    id: "copilot",
    meta: "Baraa Solutions · Ibraa · 2026",
    status: "In progress · week 1 of 4",
    title: "ERP Copilot: ask a shop's ERP in Arabic or English",
    problem:
      "Shop owners want answers like \"what sold most this month?\" or \"who owes us money?\" without opening five reports. The answers have to come from live, permissioned, multi-tenant data.",
    built:
      "A TypeScript MCP server exposes read-only ERP tools (sales summary, top items, sales by category, low stock, item search, customer aging) over the ERP's REST API. A CLI agent (AI SDK + Gemini) answers through those tools. It logs in as a low-privilege agent user and sends GET requests only, and tenant and store isolation stay enforced by the ERP. An experimental assistant inside Ibraa adds follow-up suggestions and voice questions: the recording becomes text the user reviews before sending, and the audio is not stored.",
    builtLabel: "What's built so far",
    flow: [
      { k: "ASK", v: "Question in Arabic or English, typed or spoken" },
      { k: "AGENT", v: "LLM picks tools (AI SDK + Gemini)" },
      { k: "MCP", v: "Read-only ERP tools, response-shaped" },
      { k: "ERP API", v: "GET only · agent user · tenant + store isolation" },
    ],
    notes: [
      "First run on a demo tenant: all 10 sample questions answered, every figure checked against the ERP API. No real shop data is used.",
      "Speech-to-text comparison on 5 real Egyptian-Arabic voice recordings: Gemini Flash-Lite 5% character error and 94% of key words (numbers, products, places) vs. Whisper large-v3-turbo 36% / 19% on local CPU.",
      "Next: RAG over shop documents (pgvector), human-approved write actions, an eval suite, tracing + cost per question, a React UI.",
    ],
    tags: ["TypeScript", "MCP", "AI SDK", "Gemini", "Tool use", "Laravel API", "Multi-tenancy"],
  },
  {
    id: "migration",
    meta: "E2E County · 2025 → 2026",
    title: "Migrating a 10-year-old monolith without stopping the business",
    problem: "A Zend Framework 1 system with 30+ modules, 650+ tables and several databases, still in daily use.",
    built:
      "I led the move to Laravel over 6 months with 100% data integrity, and built an AI-assisted test pipeline covering 1,600+ endpoints.",
    builtLabel: "What I did",
    result: { value: "−90%", caption: "test-writing time · regression cycles −40%" },
    tags: ["Laravel", "PHP", "Zend Framework", "PostgreSQL", "Postman", "AI-assisted tests"],
  },
];

export const alsoShipped =
  "Jarvis, a Meta/WhatsApp support platform (Developer Network) · Saudi government platforms at 10k+ daily users (Ibtikarat) · Stripe 3-D Secure and a 3s → 1.5s page load (Pyramids Freight)";

export const steps = [
  { n: "01", title: "Sit with the business", text: "Owners, cashiers, warehouse staff, doctors. I map how the work really runs, including what nobody wrote down." },
  { n: "02", title: "Build what fits", text: "Laravel, FastAPI, Vue, NestJS. Integrations are routine: 10 banks and gateways across KSA and Egypt, government APIs, WhatsApp." },
  { n: "03", title: "Deploy where it's used", text: "Their servers, their Android POS, their printers, their data. Migrations that lose nothing." },
  { n: "04", title: "Own the outcome", text: "I stay after launch to fix things and measure what happens. Software nobody uses is just a cost." },
];

export const integrations = [
  { title: "Banks & payments · KSA", items: ["Al Rajhi Bank", "Riyad Bank", "Moyasar", "Tap Payments", "Tamara (BNPL)", "Tabby (BNPL)", "Mastercard"] },
  { title: "Payments · Egypt & global", items: ["Paymob", "Fawry", "Stripe 3-D Secure", "PayPal", "Idempotent webhooks"] },
  { title: "Government, ops & messaging", items: ["Saudi government APIs (5+)", "ETA e-invoicing", "Meta / WhatsApp", "Aramex & shipping", "SMS gateways", "ERP order & stock sync"] },
];

export interface Role {
  when: string;
  title: string;
  company: string;
  where: string;
  summary: string;
  tags: string[];
}

export const experience: Role[] = [
  {
    when: "Jul 2026 → now", title: "Senior Backend & AI Engineer", company: "Awafi Clinic", where: "KSA · remote, part-time",
    summary: "AI consultation agent (realtime speech-to-text, medical report, tool calls), a RAG assistant over clinic documents, and the FastAPI + Laravel architecture behind them.",
    tags: ["Python", "FastAPI", "OpenAI Realtime", "LangChain", "pgvector", "Laravel"],
  },
  {
    when: "2026 → now", title: "Founder & Engineer", company: "Baraa Solutions", where: "Cairo",
    summary: "Ibraa, an ERP/POS for retail shops: web, Android and desktop POS on a multi-tenant Laravel core. Now building ERP Copilot (in progress), an MCP server and agent that answers owners' questions from live ERP data.",
    tags: ["Laravel 13", "Vue 3", "Capacitor", "Electron", "stancl/tenancy", "MCP"],
  },
  {
    when: "Jun 2025 → Jul 2026", title: "Senior Backend Engineer", company: "E2E County", where: "Cairo",
    summary: "Zend Framework 1 → Laravel migration (30+ modules, 650+ tables). Built an AI-assisted test pipeline for 1,600+ endpoints: test-writing time −90%, regression cycles −40%.",
    tags: ["Laravel", "PHP", "Zend Framework", "PostgreSQL", "Postman"],
  },
  {
    when: "Aug 2023 → Jun 2025", title: "Senior Backend Engineer", company: "Ibtikarat", where: "Riyadh · remote",
    summary: "Saudi government digital-transformation platforms at 10k+ daily users. Built the multi-tenant SaaS core with Laravel + Livewire and integrated 5+ government APIs.",
    tags: ["Laravel", "Livewire", "MySQL", "Redis", "Multi-tenancy", "Security"],
  },
  {
    when: "Jan → Aug 2023", title: "Backend Team Lead", company: "Developer Network", where: "Cairo",
    summary: "Led Jarvis, a Meta/WhatsApp support platform. Redis caching cut response times by 20%. Mentored 3 engineers on SOLID and clean code.",
    tags: ["Meta APIs", "WebSockets", "Laravel", "Redis", "SOLID", "TDD"],
  },
  {
    when: "Oct 2021 → Dec 2022", title: "Backend Engineer", company: "Pyramids Freight", where: "Cairo",
    summary: "Freight pricing logic and real-time shipment tracking. Added Stripe 3-D Secure (payment failures −15%) and query indexing that took page load from 3s to 1.5s.",
    tags: ["Laravel", "MySQL", "Stripe API", "Database indexing"],
  },
  {
    when: "2019 → now", title: "Freelance — custom ERP systems", company: "10+ clients", where: "Remote",
    summary: "ERPs for shipping, warehouses, accounting and manufacturing. Earlier roles 2019–2021: Abudiyab Rent A Car (dynamic pricing, Riyad Bank + Mastercard payments), ElNoor-Online, Innovation Hub, CVC, G-TECH.",
    tags: ["Laravel", "Vue", "MySQL", "Redis", "CI/CD"],
  },
];

export const openSource = [
  { name: "ai-code-reviewer", text: "GitHub Action that reviews pull requests with AI", url: "https://github.com/kamalsroor1/ai-code-reviewer" },
  { name: "nest-scaffolding-crud-manager", text: "Generates CRUD modules for NestJS + Prisma", url: "https://github.com/kamalsroor1/nest-scaffolding-crud-manager" },
  { name: "laravel-vue-modules", text: "HMVC scaffolding with a built-in CRUD generator", url: "https://github.com/kamalsroor1/laravel-vue-modules" },
  { name: "sroor-laravel-payment", text: "Multi-gateway payments package for Laravel", url: "https://github.com/Kamalsroor/sroor-laravel-payment" },
];
