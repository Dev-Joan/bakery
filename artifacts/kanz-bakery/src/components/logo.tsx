/**
 * Kanz Bakery — fine-line sourdough logo mark.
 * Pure stroke art, zero fills, zero shades — like a fine pen sketch.
 */
interface KanzLogoProps {
  size?: number;
  className?: string;
  /** Switch to a light-bg variant for dark surfaces */
  inverted?: boolean;
}

export function KanzLogo({ size = 36, className = "", inverted = false }: KanzLogoProps) {
  const bg  = inverted ? "#FFFFFF" : "#5C3A21";
  const ink = inverted ? "#5C3A21" : "#FFFFFF";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kanz Bakery logo mark"
      className={className}
    >
      {/* ── Background ───────────────────────────────────────── */}
      <rect width="40" height="40" rx="9" fill={bg} />

      {/* ── Sourdough loaf outline (fine-line only) ───────────── */}
      {/* Dome + flat base — a round artisan loaf silhouette */}
      <path
        d="M8,28.5 C8,17.5 12.5,8 20,8 C27.5,8 32,17.5 32,28.5 Q20,33 8,28.5 Z"
        stroke={ink}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ── Leaf score mark ───────────────────────────────────── */}
      {/* Classic sourdough scoring: a long oval leaf scored into the dome */}
      <path
        d="M14.5,21.5 Q20,13.5 25.5,21.5 Q20,27.5 14.5,21.5 Z"
        stroke={ink}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Stem — the little ear at the top of the score */}
      <line
        x1="20" y1="13.5"
        x2="20" y2="10.5"
        stroke={ink}
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
