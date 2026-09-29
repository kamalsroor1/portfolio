# Motion reference (Framer Motion 12)

## Shared tokens — put in `lib/motion.ts` if not present
```ts
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;   // expo-ish out, the default for entrances
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
export const SPRING = { type: "spring", stiffness: 300, damping: 30, mass: 0.8 } as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

export const stagger = (step = 0.07, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});
```

## Reveal on scroll
```tsx
"use client";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

export function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reduce ? undefined : stagger()}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </motion.div>
  );
}
// children use <motion.div variants={fadeUp}>
```

## Headline line mask reveal
Wrap each line in `overflow-hidden`, animate the inner span from `y: "110%"` to `0` with `EASE_OUT`, 0.8 s, stagger 0.08 s. Keep the real text in the DOM for SEO and screen readers.

## Magnetic button
Track pointer offset from the button centre, map to ±8–12px with `useMotionValue` + `useSpring(SPRING)`, reset on leave. Disable on touch devices (`(hover: none)`) and with reduced motion.

## Cursor spotlight card
Set CSS variables `--x`/`--y` on `pointermove` (no React state) and paint
`background: radial-gradient(400px circle at var(--x) var(--y), rgb(124 58 237 / 0.12), transparent 40%)`.

## Scroll parallax
```tsx
const ref = useRef(null);
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
```

## Timing cheatsheet
| Interaction | Duration | Easing |
|---|---|---|
| Hover colour/opacity | 150–200 ms | ease-out |
| Button press | spring | SPRING |
| Section entrance | 500–700 ms | EASE_OUT |
| Modal open / close | 300 / 200 ms | EASE_OUT / ease-in |
| Page transition | 400–600 ms | EASE_IN_OUT |

## Rules
- Animate `transform`, `opacity`, `filter` only. Never `width/height/top/left`.
- No `setState` on scroll or pointermove — use motion values or CSS variables.
- `viewport={{ once: true }}` for entrances so scrolling back up stays calm.
- Reduced motion: keep opacity fades ≤ 200 ms or no animation at all.
