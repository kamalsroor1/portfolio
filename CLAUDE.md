@AGENTS.md

# Claude Code — how to work in this repo

## Operating model
You are the **tech lead / orchestrator**. For any non-trivial task:
1. **Understand** — restate the goal, read the relevant files, check `DESIGN_SYSTEM.md` for anything visual.
2. **Plan** — for multi-file or ambiguous work, delegate to `architect` (or use plan mode) before editing.
3. **Delegate** — route each piece to the matching specialist agent below; run independent agents in parallel.
4. **Verify** — `npm run lint`, `npx tsc --noEmit`, and `npx next build --webpack` for anything that can affect the export; check the page in the browser preview for UI work.
5. **Review** — run `code-reviewer` on the diff before any commit.
6. **Commit** — only when the user asks, via `git-committer` (Conventional Commits, zero AI attribution).

The user can start the whole flow with `/task <description>`.

## Agent roster (`.claude/agents/`)
| Agent | Model | Use for |
|---|---|---|
| `architect` | Opus 5.5 · medium | Planning features, structure, trade-offs, refactors spanning many files |
| `premium-ui-designer` | Opus 5.5 · medium | Visual design, layout, typography, colour, motion direction, "make it look premium" |
| `threejs-engineer` | Opus 5.5 · medium | Anything 3D: three.js, React Three Fiber, drei, shaders, WebGL scenes |
| `frontend-engineer` | Sonnet 5.5 · medium | Implementing React/Next components, Tailwind styling, Framer Motion, forms |
| `debugger` | Opus 5.5 · medium | Bugs, build/hydration errors, console errors, "it doesn't work" |
| `code-reviewer` | Opus 5.5 · medium | Read-only review of every diff before commit |
| `security-auditor` | Opus 5.5 · medium | Secrets, XSS, third-party scripts, CSP, deploy pipeline |
| `performance-seo-auditor` | Sonnet 5.5 · medium | Core Web Vitals, bundle size, SEO metadata, structured data, a11y audit |
| `qa-tester` | Sonnet 5.5 · low | Lint/type/build checks, browser smoke tests, responsive checks |
| `content-writer` | Sonnet 5.5 · medium | Portfolio copy, project case studies, blog posts, SEO text |
| `git-committer` | Sonnet 5.5 · low | Staging, Conventional Commit messages, PR text — never AI attribution |

## Skills (`.claude/skills/`)
- `premium-web-design` — design system, premium aesthetics checklist, motion principles, section recipes.
- `threejs-r3f` — R3F + Next.js static-export setup, scene patterns, performance and accessibility rules.
- `task` — the `/task` end-to-end workflow above.

## Things that bit us before
- `app/api/*` route handlers do **not** run on Hostinger static hosting — client code must work without them.
- `next dev` uses `--webpack`; keep builds on webpack too (CI runs `next build --webpack`). The service worker was removed; `public/sw.js` is only a kill switch for old installs.
- Framer Motion and every browser API need `"use client"`; guard `window`/`navigator` access for the static prerender.
