/**
 * Kanz Bakery — inline SVG logo mark.
 * Renders a stylised bread-loaf emblem with score lines and a wheat accent.
 * Colour is driven by CSS variables so it works on any background.
 */
interface KanzLogoProps {
  /** Total size in px (width = height). Default 36. */
  size?: number;
  /** Extra Tailwind / CSS classes applied to the <svg> element. */
  className?: string;
}

export function KanzLogo({ size = 36, className = "" }: KanzLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kanz Bakery logo"
      className={className}
    >
      {/* Rounded-square bread base */}
      <rect width="36" height="36" rx="9" fill="hsl(337 52% 62%)" />

      {/* Bread loaf body */}
      <rect x="6" y="18" width="24" height="11" rx="3" fill="white" fillOpacity="0.22" />
      {/* Domed loaf top */}
      <path
        d="M8 18 C8 11 28 11 28 18"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="white"
        fillOpacity="0.30"
      />

      {/* Score lines across the dome */}
      <path d="M14 17 Q16 13 18 13" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M18 17 Q20 11.5 22 12" stroke="white" strokeWidth="1.4" strokeLinecap="round" />

      {/* Wheat grain dot — top right accent */}
      <circle cx="27" cy="9"  r="2.6" fill="white" fillOpacity="0.90" />
      <circle cx="27" cy="9"  r="1.2" fill="hsl(337 52% 62%)" />
      <path d="M27 11.6 V14" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
