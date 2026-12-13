import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PROMO } from "@/lib/config";

export const alt = "Fit Before Kickoff: free name and number on every new matched pair from Cleated New England";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource");

export default async function Image() {
  const [display, body] = await Promise.all([
    readFile(join(fontDir, "barlow-condensed/files/barlow-condensed-latin-800-italic.woff")),
    readFile(join(fontDir, "barlow/files/barlow-latin-600-normal.woff")),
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
          padding: "60px 72px",
          background: "linear-gradient(180deg, #0A1A35 0%, #10264A 70%, #1E7A4F 100%)",
          color: "#F5F6F1",
          fontFamily: "Barlow",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="80" height="80" viewBox="0 0 120 120">
            <polygon points="24,6 118,6 96,114 2,114" fill="#F5F6F1" />
            <path transform="translate(11 0) skewX(-12)" d="M82.6 29.4 A32 32 0 1 0 82.6 74.6 L70.6 62.6 A15 15 0 1 1 70.6 41.4 Z" fill="#10264A" />
            <polygon points="30,92 46,92 43,104 31,104" fill="#E5432B" />
            <polygon points="52,92 68,92 65,104 53,104" fill="#E5432B" />
            <polygon points="74,92 90,92 87,104 75,104" fill="#E5432B" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Barlow Condensed", textTransform: "uppercase" }}>
            <span style={{ fontSize: 60, lineHeight: 0.85 }}>Cleated</span>
            <span style={{ fontSize: 24, color: "#F0B429" }}>New England</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Barlow Condensed", fontSize: 30, color: "#F0B429", textTransform: "uppercase" }}>Spring 2027 offer</div>
          <div style={{ fontFamily: "Barlow Condensed", fontSize: 124, lineHeight: 0.9, textTransform: "uppercase" }}>Fit before kickoff</div>
          <div style={{ display: "flex", marginTop: 26 }}>
            <div style={{ display: "flex", background: "#F0B429", color: "#0A1A35", padding: "12px 22px", fontSize: 30 }}>
              {`Free name + number with code ${PROMO.code}. Ends ${PROMO.endsLabel}.`}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Barlow Condensed", data: display, style: "italic", weight: 800 },
        { name: "Barlow", data: body, style: "normal", weight: 600 },
      ],
    },
  );
}
