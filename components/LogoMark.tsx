type Props = { className?: string; shape?: string; letter?: string };

// The Cleated "C" badge: slanted navy plate, italic C, three studs.
export default function LogoMark({ className, shape = "#10264A", letter = "#F5F6F1" }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <polygon points="24,6 118,6 96,114 2,114" fill={shape} />
      <path transform="translate(11 0) skewX(-12)" d="M82.6 29.4 A32 32 0 1 0 82.6 74.6 L70.6 62.6 A15 15 0 1 1 70.6 41.4 Z" fill={letter} />
      <g fill="#E5432B">
        <polygon points="30,92 46,92 43,104 31,104" />
        <polygon points="52,92 68,92 65,104 53,104" />
        <polygon points="74,92 90,92 87,104 75,104" />
      </g>
    </svg>
  );
}
