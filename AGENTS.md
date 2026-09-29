<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — rules for every AI coding assistant

These rules apply to **any** AI tool working in this repo (Claude Code, Codex, Cursor, Copilot, Gemini, Windsurf, …). Claude Code loads this file through `CLAUDE.md`.

## Project in one paragraph
Personal portfolio of Kamal Salah Sroor (Senior Full-Stack & Backend Engineer), live at https://kamal-sroor.online.
Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion, built as a **fully static export**
(`output: "export"`, `trailingSlash: true`, unoptimized images) and deployed by GitHub Actions over FTP to Hostinger shared hosting on every push to `main`.
Dark "premium developer / IDE" visual identity — see `DESIGN_SYSTEM.md`. Product context: `PROJECT_OVERVIEW.md`, roadmap: `PLANNING.md`.

## Commands
- `npm run dev` — dev server on http://localhost:3000 (webpack mode)
- `npm run lint` — ESLint (must pass before commit)
- `npx tsc --noEmit` — type check (must pass before commit)
- `npx next build --webpack` — production static export to `out/` (same command CI uses)

## Hard constraints (breaking these breaks production)
1. **Static export only.** No runtime server: no Route Handlers that need a server at request time, no `cookies()`/`headers()`, no ISR, no Server Actions, no middleware. Dynamic routes need `generateStaticParams`. Anything interactive runs in the browser.
2. **No secrets in client code.** Everything in the bundle is public. Never commit tokens, keys or passwords; use `NEXT_PUBLIC_*` only for values that are safe to publish.
3. **Design tokens live in `app/globals.css` `@theme`.** Use them (`bg-bg`, `text-text-secondary`, `font-display`, …) instead of raw hex values.
4. **Respect performance budgets:** LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mid-range mobile. Heavy libraries (three.js, etc.) must be lazy-loaded client-side.
5. **Accessibility:** semantic HTML, keyboard reachable, visible focus, `prefers-reduced-motion` honoured for every animation.

## Code conventions
- TypeScript strict; no `any` without a comment explaining why.
- Components: PascalCase files in `components/{layout,sections,ui}`; content/data lives in `data/*.ts`, not hard-coded in JSX.
- Add `"use client"` only where hooks, browser APIs or animation are needed; keep the rest server components.
- Use `cn()` from `lib/utils.ts` for class merging.
- Match the surrounding code style; keep diffs minimal and focused on the task.

## Git rules — mandatory
- **Never mention any AI in git.** No `Co-Authored-By:` lines for AI tools, no "Generated with …", no 🤖, no AI/model/vendor names (Claude, Anthropic, Opus, Sonnet, GPT, OpenAI, Copilot, Gemini, Cursor, …) in commit messages, PR titles/bodies, branch names, tags, or author identity. Commits are authored by the repository owner only.
- This is enforced by `.githooks/commit-msg` (enabled automatically by `npm install` via the `prepare` script) — do not bypass it with `--no-verify`.
- Conventional Commits in English: `feat(scope): …`, `fix(scope): …`, `refactor`, `perf`, `style`, `docs`, `chore`, `ci`, `test`.
- Work on the currently checked-out branch. Ask before committing directly to `main` (pushing `main` deploys to production).
- Commit only when the user asks. Never force-push, never rewrite published history.
