/* Open Graph card (1200×630) shared by /og.png (home) and /og/<page>.png (one per page). */
import { site } from "@/data/site";

/** The default OG font has no Arabic glyphs: keep the Latin part of names like "Shiftak • شِفْتَك". */
export const ogText = (s: string) =>
  s
    .replace(/\s*[•·|]\s*[؀-ۿ][^•·|]*/g, "")
    .replace(/[؀-ۿً-ٟ]+/g, "")
    .replace(/[\s\p{Extended_Pictographic}️‍]+$/u, "")
    .replace(/\s{2,}/g, " ")
    .trim();

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).replace(/[\s,.;:—-]+\S*$/, "")}…` : s);

export function OgCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const t = clip(ogText(title), 90);
  const size = t.length > 60 ? 58 : t.length > 34 ? 68 : 80;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0b0c", padding: "64px 80px", color: "#f2efe9", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 60, height: 60, borderRadius: 16, border: "3px solid #E8B04B", color: "#E8B04B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800 }}>KS</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{site.name}</div>
          <div style={{ fontSize: 19, color: "#8b867d", letterSpacing: 2, textTransform: "uppercase" }}>{site.tagline}</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 22, color: "#E8B04B", letterSpacing: 3, textTransform: "uppercase" }}>{eyebrow}</div>
        <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.06, letterSpacing: -1.5 }}>{t}</div>
        {subtitle && <div style={{ fontSize: 27, color: "#b9b3a8", lineHeight: 1.35 }}>{clip(ogText(subtitle), 150)}</div>}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #232325", paddingTop: 22, fontSize: 21, color: "#8b867d" }}>
        <span>{site.url.replace("https://", "")}</span>
        <span>{site.status}</span>
      </div>
    </div>
  );
}
