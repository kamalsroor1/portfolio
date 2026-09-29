---
name: premium-web-design
description: Premium, award-level web design system and checklist for this portfolio — typography scale, colour/token usage, spacing rhythm, layout grids, glassmorphism/depth, micro-interactions, scroll-driven motion with Framer Motion, and section recipes (hero, about, projects, case study, contact). Use whenever designing, redesigning, polishing or reviewing any UI, or when the user says premium, modern, luxury, Awwwards, elegant, "make it look better", animation, or hover effects.
---

# Premium Web Design

The goal is a site that feels **expensive, calm and precise** — not busy. Premium comes from restraint, typographic confidence, perfect spacing and motion that feels physical.

## 1. Before designing
1. Read `DESIGN_SYSTEM.md` and the `@theme` block in `app/globals.css` — these are the source of truth.
2. Name the **one** thing the section must communicate and the **one** action the visitor should take.
3. Pick a layout recipe from [references/section-recipes.md](references/section-recipes.md).

## 2. The premium checklist (every UI change must pass)
- [ ] **Hierarchy**: one dominant element per viewport; at most 3 text sizes visible at once.
- [ ] **Type**: display in Oswald with `clamp()` fluid sizing and tight leading (0.9–1.05); body in Nunito at 16–18px, line-height 1.6, max-width ~65ch; mono labels uppercase with wide tracking (`tracking-[0.2em]`).
- [ ] **Spacing**: 8px scale only (Tailwind 2/4/6/8/12/16/24/32); sections use `py-24 md:py-32`; consistent gutters `px-6 md:px-12`.
- [ ] **Colour**: 90% neutrals, accents (violet/cyan) ≤ 10% of the surface and only on things that matter (CTA, active state, key metric). Never pure `#000` on large surfaces.
- [ ] **Depth**: layered surfaces (`bg` → `bg-surface` → `bg-elevated`), 1px borders at low opacity (`border-white/[0.06]`), soft large shadows, subtle noise/gradient — no heavy drop shadows.
- [ ] **Motion**: purposeful, ≤ 600 ms, only `transform`/`opacity`/`filter`; reduced-motion fallback present.
- [ ] **Details**: custom focus rings, `::selection` colour, smooth hover transitions (150–250 ms), consistent radii (pick one of 12/16/24 per component family), optical alignment of icons.
- [ ] **Responsive**: checked at 375 / 768 / 1280 / 1920; no horizontal scroll; tap targets ≥ 44px.
- [ ] **Performance**: no CLS, images sized, heavy visuals lazy-loaded.
- [ ] **Contrast**: body text ≥ 4.5:1, large text ≥ 3:1.

## 3. Motion system
Details and copy-paste variants: [references/motion.md](references/motion.md).
- Entrances: fade + 16–24px rise, `ease: [0.22, 1, 0.36, 1]`, 0.5–0.7 s, stagger 0.06–0.08 s.
- Interactions: springs (`stiffness: 300, damping: 30`) for hover/press/magnetic buttons.
- Scroll: `useScroll` + `useTransform` for parallax (≤ 10–15% displacement), progress indicators, pinned storytelling.
- Text: split-line reveals (mask + translateY) for headlines only — never for body copy.
- Always gate with `useReducedMotion()`; reduced = opacity-only or none.

## 4. Signature premium techniques (use sparingly — max 2–3 per page)
- Spotlight/radial gradient that follows the cursor on cards.
- Magnetic CTA button.
- Grain/noise overlay at 3–5% opacity for richness.
- Animated gradient border (conic-gradient mask) on the primary card.
- Marquee of tech logos with edge fade masks.
- Large outlined/stroked display typography behind content.
- Bento grid for skills/services.
- Subtle 3D hero element (hand off to `threejs-engineer`; see the `threejs-r3f` skill).

## 5. Anti-patterns (reject these)
Rainbow gradients, more than two accent colours, glow on everything, bouncy easing on large elements, autoplaying loud motion, text over busy backgrounds without a scrim, centred long paragraphs, low-contrast grey-on-grey body text, icon soup, scroll-jacking.

## 6. Verify
Open http://localhost:3000 in the browser pane, screenshot at mobile and desktop, check the console, then run the checklist above and report which items pass.
