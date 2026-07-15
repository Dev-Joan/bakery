/**
 * Kanz Bakery — flat SVG logo mark.
 * Two-colour only: Chocolate Brown (#5C3A21) background + White wheat motif.
 * Zero gradients, zero opacity, zero drop-shadows — purely flat.
 */
interface KanzLogoProps {
  size?: number;
  className?: string;
  /** Switch to a light-bg variant (white rect + brown wheat) for dark surfaces */
  inverted?: boolean;
}

export function KanzLogo({ size = 36, className = "", inverted = false }: KanzLogoProps) {
  const bg    = inverted ? "#FFFFFF" : "#5C3A21";
  const ink   = inverted ? "#5C3A21" : "#FFFFFF";
  const grain = inverted ? "#C68B59" : "#FFFFFF";   /* caramel accent on normal, white on inverted */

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
      {/* ── Background rounded square ─────────────────────────────── */}
      <rect width="40" height="40" rx="10" fill={bg} />

      {/* ── Wheat stalk ──────────────────────────────────────────── */}
      {/* Central stem */}
      <line x1="20" y1="33" x2="20" y2="9" stroke={ink} strokeWidth="2" strokeLinecap="round" />

      {/* Apex grain */}
      <ellipse cx="20" cy="9.5" rx="3" ry="4.5" fill={grain} />

      {/* Left grains */}
      <ellipse
        cx="14.5" cy="16"
        rx="4.5" ry="2"
        transform="rotate(-38 14.5 16)"
        fill={ink}
      />
      <ellipse
        cx="13.5" cy="22"
        rx="4.5" ry="2"
        transform="rotate(-32 13.5 22)"
        fill={ink}
      />

      {/* Right grains */}
      <ellipse
        cx="25.5" cy="16"
        rx="4.5" ry="2"
        transform="rotate(38 25.5 16)"
        fill={ink}
      />
      <ellipse
        cx="26.5" cy="22"
        rx="4.5" ry="2"
        transform="rotate(32 26.5 22)"
        fill={ink}
      />

      {/* Short stem filaments connecting grains to stalk */}
      <line x1="20" y1="16" x2="15.5" y2="14.5" stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="22" x2="14.5" y2="20.5" stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="16" x2="24.5" y2="14.5" stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="22" x2="25.5" y2="20.5" stroke={ink} strokeWidth="1.2" strokeLinecap="round" />

      {/* Small base arc — the bakery "loaf" base */}
      <path
        d="M14 33 Q20 29 26 33"
        stroke={ink}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
