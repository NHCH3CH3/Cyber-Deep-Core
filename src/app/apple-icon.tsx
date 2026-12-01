import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#08090C" }}>
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d="M16 1.5 30.5 16 16 30.5 1.5 16Z" fill="none" stroke="#F5F7FA" strokeOpacity=".5" />
          <path d="M16 7.5 24.5 16 16 24.5 7.5 16Z" fill="none" stroke="#F5F7FA" strokeOpacity=".9" />
          <path d="M16 12.5 19.5 16 16 19.5 12.5 16Z" fill="#4D8DFF" />
        </svg>
      </div>
    ),
    size,
  );
}
