import { site, faq, facts, education, aboutIntro } from "@/data/site";
import { caseStudies, experience } from "@/data/work";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { abs } from "@/lib/seo";
import { cleanTitle } from "@/lib/text";

export const dynamic = "force-static";

/**
 * /llms.txt (https://llmstxt.org): a plain Markdown summary for AI assistants and LLM-based search.
 * Built from the same data as the pages, so it never drifts from the site.
 */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    aboutIntro,
    "",
    `- [About ${site.name}](${abs("/about/")}): full profile, experience timeline, skills and contact`,
    `- [What is a Forward Deployed Engineer?](${abs("/forward-deployed-engineer/")}): the role explained, with examples from his work`,
    "",
    "## Key facts",
    ...facts.map((f) => `- ${f.label}: ${f.value}`),
    `- Education: ${education.degree}, ${education.school} (${education.year})`,
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsapp}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    `- CV (PDF): ${site.url}${site.cvUrl}`,
    "",
    "## Experience",
    ...experience.map((r) => `- ${r.when}: ${r.title}, ${r.company} (${r.where}). ${r.summary}`),
    "",
    "## Selected work",
    ...caseStudies.map((c) => `- ${c.title} (${c.meta}): ${c.problem} ${c.built}`),
    "",
    "## Case studies",
    ...projects.map((p) => `- [${p.title}](${abs(`/projects/${p.slug}/`)}): ${p.shortDescription}`),
    "",
    "## Articles",
    ...blogPosts.map((b) => `- [${cleanTitle(b.title)}](${abs(`/blog/${b.slug}/`)}): ${b.summary}`),
    "",
    "## Frequently asked questions",
    ...faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Optional",
    `- [LinkedIn posts](${abs("/posts/")}): short notes on backend and AI engineering, in Arabic and English`,
    `- [Contact](${abs("/contact/")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
