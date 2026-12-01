/**
 * Chat backend contract. Today the site ships the canned demo provider; a real RAG
 * service plugs in by setting NEXT_PUBLIC_CHAT_ENDPOINT at build time (no keys in the
 * client — the endpoint holds them). Expected endpoint contract:
 *   POST { question: string, history: {role, content}[] }
 *   → 200 { answer: string, sources?: string[], found: boolean }
 */
export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ChatAnswer {
  answer: string;
  sources: string[];
  /** false = nothing relevant in the documents; the bot refuses to guess. */
  found: boolean;
}

export interface ChatProvider {
  readonly demo: boolean;
  ask(question: string, history: ChatTurn[]): Promise<ChatAnswer>;
}

const KB: [RegExp, string, string][] = [
  // Specific questions first: the first matching pattern wins.
  [/kubernetes|k8s|react native|flutter|swift|kotlin|\.net|c#|golang|\bgo\b|java\b/i, "Kubernetes: basics only. React Native and other native-mobile stacks are not part of his professional experience. His production work is Laravel, FastAPI and NestJS backends with Vue/React front ends. For anything specific, ask Kamal directly: kamal.s.sroor@gmail.com.", "cv · skills"],
  [/where|based|location|live|city|country|timezone|time zone/i, "Based in Cairo, Egypt (UTC+2). Open to remote work, or relocating to KSA, UAE or Qatar.", "cv · basics"],
  [/salary|rate|compensation|pay range|expect/i, "That isn't in his documents. Please ask Kamal directly: kamal.s.sroor@gmail.com or WhatsApp +20 101 231 6954.", "site · Contact"],
  [/copilot|mcp|tool[- ]?use|voice|speech|whisper/i, "He is building ERP Copilot (in progress, week 1 of 4): a TypeScript MCP server with read-only tools over the Ibraa ERP's REST API, and an agent (AI SDK + Gemini) that answers through them. It runs as a low-privilege, GET-only user with tenant and store isolation enforced by the ERP. He also compared speech-to-text engines on real Egyptian-Arabic recordings and added an experimental voice assistant inside the ERP. Next: RAG, human-approved actions and evals.", "site · ERP Copilot"],
  [/\byears?\b|experience|how long|senior|background|who is|about (him|kamal)/i, "7+ years professionally, since 2019. He has been a backend engineer and team lead at companies in Egypt and Saudi Arabia (Pyramids Freight, Developer Network, Ibtikarat, E2E County, SDC App), builds custom ERPs as a freelancer, has built AI agents for a Saudi clinic, and is building Ibraa, his own ERP + POS for retail shops.", "cv · experience"],
  [/contact|hire|email|whatsapp|reach|cv|resume|interview/i, "Email kamal.s.sroor@gmail.com or message him on WhatsApp — both are on the Contact page, along with the CV. He's available in about 15 days from an offer.", "site · Contact"],
  [/\b(ai|agent|rag|llm|chatbot|openai)\b/i, "For a Saudi healthcare client he built an AI agent that transcribes doctor–patient video calls in real time (OpenAI Realtime API), drafts the medical report and writes it into the clinic system with tool calls — documentation went from ~30 min to under 10. He also built a RAG assistant over the clinic documents with LangChain + pgvector.", "cv · AI agents"],
  [/pay|bank|gateway|stripe|tamara|tabby|fawry|paymob/i, "He has integrated 10+ banks and gateways in production: Al Rajhi, Riyad Bank, Moyasar, Tap, Tamara, Tabby and Mastercard in KSA; Paymob, Fawry, Stripe 3-D Secure and PayPal elsewhere — with idempotent webhook handling.", "cv · Payments & Banking"],
  [/reloc|availab|remote|visa|move|start|notice/i, "He can start about 15 days from an offer. He is open to remote roles or relocating to KSA, UAE or Qatar, and is based in Cairo, Egypt (UTC+2). For exact dates, ask him directly: kamal.s.sroor@gmail.com.", "cv · basics"],
  [/forward|fde|why/i, "He enjoys the part outside the code most: sitting with the people who use a system, finding what really hurts and shipping the fix where they work — from 10+ custom ERPs built directly with business owners to on-site POS deployments.", "site · Story"],
  [/erp|retail|pos|ibraa|shop/i, "He has built custom ERPs for 10+ companies (shipping, warehouses, accounting, manufacturing) and Ibraa — a multi-tenant ERP + POS for retail shops on web, Android and desktop.", "site · Selected work"],
  [/migrat|zend|laravel|legacy|monolith/i, "At E2E County he led the migration of a 10-year-old Zend Framework 1 monolith (30+ modules, 650+ tables) to Laravel over 6 months with 100% data integrity, plus an AI-assisted test pipeline for 1,600+ endpoints.", "cv · E2E County"],
  [/stack|skill|python|php|node|nest|vue|react|tech/i, "Laravel (PHP 8), FastAPI (Python) and NestJS on the backend; Vue, Nuxt and React on the front; MySQL, PostgreSQL and Redis for data; Docker, GitHub Actions and Nginx to ship.", "site · Toolbox"],
  [/educat|degree|universit|certif/i, "B.Sc. in Management Information Systems from New Cairo Academy (2024), plus Docker & CI/CD, Advanced PHP Optimization and Laravel certifications.", "cv · education"],
];

export const demoProvider: ChatProvider = {
  demo: true,
  async ask(question) {
    await new Promise((r) => setTimeout(r, 900));
    const hit = KB.find(([re]) => re.test(question));
    if (!hit) {
      return { answer: "I don't have that in Kamal's documents, so I won't guess. You can ask him directly at kamal.s.sroor@gmail.com.", sources: [], found: false };
    }
    return { answer: hit[1], sources: [hit[2]], found: true };
  },
};

export function httpProvider(endpoint: string): ChatProvider {
  return {
    demo: false,
    async ask(question, history) {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(`chat ${res.status}`);
      const data = (await res.json()) as Partial<ChatAnswer>;
      const sources = Array.isArray(data.sources) ? data.sources.map(String) : [];
      return { answer: String(data.answer ?? ""), sources, found: data.found ?? true };
    },
  };
}

export function getChatProvider(): ChatProvider {
  const endpoint = process.env.NEXT_PUBLIC_CHAT_ENDPOINT;
  return endpoint ? httpProvider(endpoint) : demoProvider;
}

/** Guess, before answering, whether the question will hit the documents — drives the RAG animation. */
export const demoWillFind = (q: string) => KB.some(([re]) => re.test(q));
