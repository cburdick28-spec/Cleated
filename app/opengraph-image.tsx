import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Cleated New England: custom soccer cleats, designed by you";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource");

export default async function Image() {
  const [display, body] = await Promise.all([
    readFile(join(fontDir, "barlow-condensed/files/barlow-condensed-latin-800-italic.woff")),
    readFile(join(fontDir, "barlow/files/barlow-latin-500-normal.woff")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(180deg, #0A1A35 0%, #10264A 70%, #1E7A4F 100%)",
          color: "#F5F6F1",
          fontFamily: "Barlow",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="84" height="84" viewBox="0 0 120 120">
            <polygon points="24,6 118,6 96,114 2,114" fill="#F5F6F1" />
            <path transform="translate(11 0) skewX(-12)" d="M82.6 29.4 A32 32 0 1 0 82.6 74.6 L70.6 62.6 A15 15 0 1 1 70.6 41.4 Z" fill="#10264A" />
            <polygon points="30,92 46,92 43,104 31,104" fill="#E5432B" />
            <polygon points="52,92 68,92 65,104 53,104" fill="#E5432B" />
            <polygon points="74,92 90,92 87,104 75,104" fill="#E5432B" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Barlow Condensed", textTransform: "uppercase" }}>
            <span style={{ fontSize: 64, lineHeight: 0.85 }}>Cleated</span>
            <span style={{ fontSize: 26, color: "#F0B429" }}>New England</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Barlow Condensed", fontSize: 112, lineHeight: 0.9, textTransform: "uppercase", maxWidth: 980 }}>
            Nobody else on the pitch has your boots
          </div>
          <div style={{ fontSize: 34, marginTop: 24, color: "rgba(245,246,241,0.85)" }}>
            Custom soccer cleats, designed by you and hand-finished in New England.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Barlow Condensed", data: display, style: "italic", weight: 800 },
        { name: "Barlow", data: body, style: "normal", weight: 500 },
      ],
    },
  );
}
