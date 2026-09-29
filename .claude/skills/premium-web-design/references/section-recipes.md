# Section recipes

Each recipe is a starting point — adapt it to the content, but keep its structure and rhythm.

## Hero
- Full viewport (`min-h-[100svh]`), content anchored bottom-left or centred on a 12-column grid.
- Mono eyebrow (`.../Hero`), giant Oswald name (`clamp(3.5rem, 12vw, 11rem)`), one-line value proposition, two CTAs (primary filled, secondary ghost).
- Background: deep gradient + grain + optional subtle 3D object or particle field (lazy, with a static poster).
- Social links in a vertical rail; a scroll hint at the bottom.
- LCP element is the headline text — never block it behind JS animation (render visible and animate from `opacity: 0.001` only if needed).

## About / profile
- Two columns on desktop: a facts table (mono labels, hairline dividers) and a short narrative plus metrics.
- 3–4 animated counters (years, projects, clients, uptime) in large display type.

## Skills — bento grid
- `grid-cols-6` bento: 1 large tile (primary stack), 2 medium, 3 small. Tiles use layered surfaces and a spotlight hover.
- Logos monochrome at 60% opacity, full colour on hover.

## Experience timeline
- Vertical line with a scroll-progress fill; each role = company, title, dates (mono), 2–3 impact bullets with numbers.

## Projects
- Featured project: large media card (16:10) with a hover zoom (scale 1.03, 600 ms) and a tech badge row.
- Grid for the rest; filters as pill toggles with an animated underline (`layoutId`).
- Case study page: hero image → Context → Challenge → Approach (architecture diagram) → Results (big metrics) → Stack → next project link.

## Blog
- Editorial list: date (mono) · title (display) · reading time; hover reveals an arrow and shifts the title by 4px.

## Contact
- Big statement headline ("Let's build something that scales."), email as a large copy-to-clipboard link, a short form with inline validation and a success animation, and availability status with a pulsing dot.

## Footer
- Oversized name wordmark cropped at the bottom edge, nav links, socials, a back-to-top button, local time in Cairo.
