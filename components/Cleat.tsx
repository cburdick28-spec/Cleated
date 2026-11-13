import type { CleatColors } from "@/lib/config";

type Props = {
  colors: CleatColors;
  name?: string;
  number?: string;
  className?: string;
  title?: string;
};

const UPPER =
  "M78 268 C58 230 58 160 92 112 C110 104 128 108 140 122 C160 146 195 146 222 118 C232 104 250 100 262 112 C330 160 430 192 520 214 C572 226 604 246 596 268 Z";

const STUDS = [112, 168, 372, 432, 492, 550];
const LACES = [
  [282, 130],
  [312, 142],
  [342, 154],
  [372, 165],
  [402, 176],
  [432, 187],
];

// Decides whether dark or light ink reads better on a given hex colour.
function inkOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.6 ? "#10264A" : "#F5F6F1";
}

export default function Cleat({ colors, name = "", number = "", className, title = "Soccer cleat preview" }: Props) {
  const id = `c${colors.upper.slice(1)}${colors.accent.slice(1)}`;
  const outline = "#0A1A35";
  return (
    <svg viewBox="30 70 600 270" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id={id}>
          <path d={UPPER} />
        </clipPath>
      </defs>

      <ellipse cx="335" cy="322" rx="275" ry="10" fill="#0A1A35" opacity="0.12" />

      {STUDS.map((x) => (
        <path key={x} d={`M${x - 15} 288 L${x + 15} 288 L${x + 9} 314 L${x - 9} 314 Z`} fill={colors.studs} stroke={outline} strokeWidth="3" strokeLinejoin="round" />
      ))}

      <path d="M70 264 L598 264 C602 280 590 291 570 291 L100 291 C80 291 66 282 70 264 Z" fill={colors.sole} stroke={outline} strokeWidth="3" strokeLinejoin="round" />

      <path d={UPPER} fill={colors.upper} />
      <g clipPath={`url(#${id})`}>
        {/* heel counter */}
        <path d="M60 280 L60 100 L96 100 C108 160 130 215 168 280 Z" fill={colors.accent} />
        {/* toe cap */}
        <path d="M476 280 C484 244 502 224 530 210 L620 230 L620 280 Z" fill={colors.accent} />
        {/* midfoot slash */}
        <path d="M268 280 L330 280 L390 100 L328 100 Z" fill={colors.accent} />
        {/* stitch line */}
        <path d="M84 252 L590 252" fill="none" stroke={outline} strokeWidth="2" strokeDasharray="7 6" opacity="0.35" />
        {number && (
          <text x="103" y="232" textAnchor="middle" fontFamily="'Barlow Condensed', sans-serif" fontWeight="800" fontStyle="italic" fontSize="44" fill={inkOn(colors.accent)}>
            {number}
          </text>
        )}
        {name && (
          <text x="182" y="240" fontFamily="'Barlow Condensed', sans-serif" fontWeight="700" fontStyle="italic" fontSize="24" fill={inkOn(colors.upper)} textLength={name.length > 7 ? 74 : undefined} lengthAdjust="spacingAndGlyphs">
            {name.toUpperCase()}
          </text>
        )}
      </g>
      <path d={UPPER} fill="none" stroke={outline} strokeWidth="3.5" strokeLinejoin="round" />
      {/* ankle opening */}
      <path d="M140 122 C160 146 195 146 222 118" fill="none" stroke={outline} strokeWidth="7" strokeLinecap="round" opacity="0.25" />

      {LACES.map(([x, y]) => (
        <path key={x} d={`M${x + 4} ${y + 6} L${x - 12} ${y + 34}`} stroke={colors.laces} strokeWidth="7" strokeLinecap="round" />
      ))}
      {LACES.map(([x, y]) => (
        <path key={`o${x}`} d={`M${x + 4} ${y + 6} L${x - 12} ${y + 34}`} stroke={outline} strokeWidth="1.5" strokeLinecap="round" opacity="0.35" fill="none" transform="translate(4 2)" />
      ))}
    </svg>
  );
}
