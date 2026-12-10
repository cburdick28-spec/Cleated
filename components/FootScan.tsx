import Cleat from "./Cleat";
import { DESIGNS } from "@/lib/config";

// Top-down outline of a right foot: big toe on the left, heel at the bottom.
const FOOT =
  "M108 428 C80 428 66 408 66 380 C66 345 76 318 72 290 C68 255 50 225 46 185 C42 142 50 104 80 86 C104 72 140 74 160 94 C176 112 176 142 170 176 C164 215 150 246 148 290 C146 335 150 360 148 390 C146 415 132 428 108 428 Z";
const TOES = [
  { cx: 80, cy: 46, rx: 19, ry: 24 },
  { cx: 110, cy: 42, rx: 11, ry: 14 },
  { cx: 132, cy: 50, rx: 10, ry: 13 },
  { cx: 150, cy: 64, rx: 9, ry: 11 },
  { cx: 165, cy: 82, rx: 8, ry: 10 },
];
const CHALK = "#F5F6F1";
const GOLD = "#F0B429";

/** The hero picture: a 3D scan of a foot, matched to a boot. Labels name what the scan reads; no measurements are shown. */
export default function FootScan() {
  const boot = DESIGNS[0].colors;
  return (
    <div
      className="stage-turf relative overflow-hidden px-5 py-8 sm:px-10"
      style={{ clipPath: "polygon(5% 0, 100% 0, 95% 100%, 0 100%)" }}
    >
      <div className="stage-chalk pointer-events-none absolute inset-x-0 bottom-0 h-1/2" aria-hidden="true" />
      <div className="relative grid grid-cols-[0.75fr_1.25fr] items-center gap-2 sm:gap-6">
        <svg viewBox="0 0 240 470" className="w-full" role="img" aria-label="A foot being 3D scanned for length, width, arch and heel shape">
          <defs>
            <clipPath id="foot-clip">
              <path d={FOOT} />
              {TOES.map((t) => <ellipse key={t.cx} {...t} />)}
            </clipPath>
            <linearGradient id="scan-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={GOLD} stopOpacity="0" />
              <stop offset="0.8" stopColor={GOLD} stopOpacity="0.55" />
              <stop offset="1" stopColor={GOLD} stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Mesh inside the foot, like a scan's point cloud */}
          <g clipPath="url(#foot-clip)">
            <rect x="0" y="0" width="240" height="470" fill="#0A1A35" opacity="0.55" />
            {Array.from({ length: 30 }, (_, i) => (
              <path key={`h${i}`} d={`M0 ${20 + i * 14} Q120 ${12 + i * 14} 240 ${20 + i * 14}`} stroke={CHALK} strokeOpacity="0.28" strokeWidth="1" fill="none" />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <path key={`v${i}`} d={`M${30 + i * 13} 0 Q${36 + i * 13} 235 ${30 + i * 13} 470`} stroke={CHALK} strokeOpacity="0.18" strokeWidth="1" fill="none" />
            ))}
            <g className="scan-beam">
              <rect x="0" y="-60" width="240" height="60" fill="url(#scan-beam)" />
              <rect x="0" y="-2" width="240" height="3" fill={GOLD} />
            </g>
          </g>
          <path d={FOOT} fill="none" stroke={CHALK} strokeWidth="3" strokeLinejoin="round" />
          {TOES.map((t) => <ellipse key={`o${t.cx}`} {...t} fill="none" stroke={CHALK} strokeWidth="3" />)}

          {/* What the scan reads */}
          <g stroke={GOLD} strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M196 22 L196 428 M188 30 L196 22 L204 30 M188 420 L196 428 L204 420" />
            <path d="M44 150 L174 150 M52 142 L44 150 L52 158 M166 142 L174 150 L166 158" strokeDasharray="0" />
            <path d="M62 300 C40 290 38 260 50 236" strokeDasharray="4 5" />
            <ellipse cx="108" cy="404" rx="30" ry="18" strokeDasharray="4 5" />
          </g>
          <g fontFamily="'Barlow Condensed', sans-serif" fontWeight="800" fontStyle="italic" fontSize="20" fill={CHALK}>
            <text x="206" y="232" transform="rotate(90 206 232)" textAnchor="middle">LENGTH</text>
            <text x="109" y="140" textAnchor="middle">WIDTH</text>
            <text x="4" y="276" textAnchor="start">ARCH</text>
            <text x="108" y="458" textAnchor="middle">HEEL</text>
          </g>
        </svg>

        <div className="relative">
          <p className="heading mb-1 text-center text-lg text-gold sm:text-xl" aria-hidden="true">Matched to your foot</p>
          <Cleat colors={boot} className="w-full drop-shadow-[0_14px_18px_rgba(10,26,53,0.35)]" title="The boot model and width matched to the scan" />
        </div>
      </div>
    </div>
  );
}
