import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export const alt = `${siteConfig.name} — The Digital Infrastructure of What's Next`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const lines = Array.from({ length: 17 }, (_, i) => i * 75);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(70% 90% at 80% 40%, #12243f 0%, #08090C 60%)",
          color: "#F5F7FA",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {lines.map((x) => (
          <div key={`v${x}`} style={{ position: "absolute", left: x, top: 0, width: 1, height: 630, background: "rgba(245,247,250,0.05)" }} />
        ))}
        {lines.slice(0, 9).map((y) => (
          <div key={`h${y}`} style={{ position: "absolute", top: y, left: 0, height: 1, width: 1200, background: "rgba(245,247,250,0.05)" }} />
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="44" height="44" viewBox="0 0 32 32">
            <path d="M16 1.5 30.5 16 16 30.5 1.5 16Z" fill="none" stroke="#F5F7FA" strokeOpacity=".5" />
            <path d="M16 7.5 24.5 16 16 24.5 7.5 16Z" fill="none" stroke="#F5F7FA" strokeOpacity=".9" />
            <path d="M16 12.5 19.5 16 16 19.5 12.5 16Z" fill="#4D8DFF" />
          </svg>
          <div style={{ fontSize: 22, letterSpacing: 8 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 0.98, letterSpacing: -3, fontWeight: 600 }}>
            <span>The digital infrastructure</span>
            <span style={{ display: "flex" }}>
              of what&apos;s<span style={{ color: "#7FB0FF", marginLeft: 22 }}>next.</span>
            </span>
          </div>
          <div style={{ marginTop: 28, fontSize: 22, color: "#8A94A6", letterSpacing: 4, textTransform: "uppercase" }}>
            {siteConfig.tagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
