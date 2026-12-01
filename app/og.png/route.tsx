import { ImageResponse } from "next/og";
import { site, proof } from "@/data/site";

export const dynamic = "force-static";

/** 1200×630 Open Graph / Twitter card, generated at build time into out/og.png. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0b0c", padding: "72px 80px", color: "#f2efe9", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, border: "3px solid #E8B04B", color: "#E8B04B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800 }}>KS</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>{site.name}</div>
            <div style={{ fontSize: 20, color: "#8b867d", letterSpacing: 3, textTransform: "uppercase" }}>{site.tagline}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>I ship software</div>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>
            <span style={{ color: "#E8B04B", fontStyle: "italic", marginRight: 22 }}>inside</span> real businesses.
          </div>
        </div>
        <div style={{ display: "flex", gap: 44, borderTop: "2px solid #232325", paddingTop: 28 }}>
          {proof.map((p) => (
            <div key={p.value} style={{ display: "flex", flexDirection: "column", maxWidth: 230 }}>
              <div style={{ fontSize: 34, fontWeight: 700, color: "#E8B04B" }}>{p.value}</div>
              <div style={{ fontSize: 18, color: "#8b867d" }}>{p.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
