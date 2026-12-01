/**
 * Toolbox — plain lists, no percentages (the % radar is on the REMOVE list).
 * Merged from the old skills.ts and ~/projects/cv/data/cv.yaml.
 */
export interface ToolGroup {
  title: string;
  items: string[];
}

export const toolbox: ToolGroup[] = [
  { title: "Build", items: ["PHP 8 / Laravel · Livewire", "Python / FastAPI", "Node / NestJS · TypeScript", "Vue · Nuxt · React", "Zend Framework (legacy)"] },
  { title: "Data", items: ["MySQL", "PostgreSQL · JSONB", "Redis (cache, queues)", "MongoDB", "Prisma · Eloquent"] },
  { title: "Ship", items: ["Docker · GitHub Actions", "Nginx · Linux · AWS", "Android (Capacitor)", "Electron", "Kubernetes (basics)"] },
  { title: "Integrate", items: ["Banks & gateways (KSA + Egypt)", "Shipping APIs", "Meta / WhatsApp", "ETA e-invoicing", "WebSockets · webhooks"] },
  { title: "AI", items: ["OpenAI API & Realtime", "RAG · pgvector", "LangChain", "AI-assisted testing", "Claude Code"] },
];

export const practices = [
  "Multi-tenant SaaS",
  "SOLID · DDD · TDD",
  "OAuth · JWT · RBAC · OWASP",
  "PHPUnit · Playwright · Postman",
  "Agile / Scrum · mentoring",
];

export const domains = ["FinTech", "E-commerce", "Logistics", "Multi-tenant SaaS", "ERP & retail", "Healthcare AI"];
