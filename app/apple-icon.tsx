import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F5F6F1" }}>
        <svg width="136" height="136" viewBox="0 0 120 120">
          <polygon points="24,6 118,6 96,114 2,114" fill="#10264A" />
          <path transform="translate(11 0) skewX(-12)" d="M82.6 29.4 A32 32 0 1 0 82.6 74.6 L70.6 62.6 A15 15 0 1 1 70.6 41.4 Z" fill="#F5F6F1" />
          <polygon points="30,92 46,92 43,104 31,104" fill="#E5432B" />
          <polygon points="52,92 68,92 65,104 53,104" fill="#E5432B" />
          <polygon points="74,92 90,92 87,104 75,104" fill="#E5432B" />
        </svg>
      </div>
    ),
    size,
  );
}
