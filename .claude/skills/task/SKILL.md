---
name: task
description: End-to-end delivery workflow for any feature, fix or redesign in this portfolio — understand, plan, delegate to specialist agents, verify, review, and (optionally) commit. Invoke as /task <what you want>.
argument-hint: "<describe the feature, bug or change> [--commit]"
disable-model-invocation: true
---

# /task — deliver a change end to end

Task from the user: **$ARGUMENTS**

Follow these phases in order. Keep the user informed with one short line per phase.

## Phase 1 — Understand
- Restate the goal in one sentence and list any assumptions.
- Read the relevant files and, for anything visual, `DESIGN_SYSTEM.md`.
- If a genuine product decision is missing (not something you can infer), ask **one** concise question; otherwise continue.

## Phase 2 — Plan
- Small, single-file change → plan inline in 2–4 bullets.
- Anything larger, ambiguous, or adding a dependency → delegate to the `architect` agent and follow its plan.

## Phase 3 — Build (delegate to specialists; run independent ones in parallel)
| Work type | Agent |
|---|---|
| Visual design, layout, motion, polish | `premium-ui-designer` |
| 3D / three.js / R3F / shaders | `threejs-engineer` |
| Standard component/page/data/logic work | `frontend-engineer` |
| Copy, case studies, blog posts, SEO text | `content-writer` |
| Something is broken | `debugger` |

Give each agent: the goal, the exact files, the constraints from `AGENTS.md`, and the acceptance criteria.

## Phase 4 — Verify
Run the `qa-tester` agent (lint, type check, `next build --webpack`, browser smoke test). For performance-sensitive work (3D, big animations, new libraries) also run `performance-seo-auditor`. Fix failures via the owning agent, then re-verify.

## Phase 5 — Review
Run `code-reviewer` on the diff (and `security-auditor` if the change touches integrations, secrets, forms, headers or CI). Resolve every Blocker and Should-fix.

## Phase 6 — Deliver
- Summarise for the user: what changed (files), how it was verified, anything left open.
- Commit **only** if the user passed `--commit` or asks for it: hand off to `git-committer` (Conventional Commits, no AI attribution, confirm first if on `main`).
