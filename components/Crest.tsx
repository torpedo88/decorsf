// Stylized gold crest monogram — evokes the Decor SF logo (crown + ring + DSF).
// Vector so it scales crisp and themes cleanly.

export function Crest({
  className = "",
  title = "Decor SF crest",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d77c" />
          <stop offset="50%" stopColor="#d9b44a" />
          <stop offset="100%" stopColor="#b88a2c" />
        </linearGradient>
      </defs>
      <g
        stroke="url(#crestGold)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* crown */}
        <path d="M60 8 L60 16" />
        <path d="M44 26 L40 14 L50 22 L60 12 L70 22 L80 14 L76 26" fill="none" />
        <circle cx="40" cy="14" r="1.6" fill="url(#crestGold)" />
        <circle cx="60" cy="12" r="1.8" fill="url(#crestGold)" />
        <circle cx="80" cy="14" r="1.6" fill="url(#crestGold)" />
        {/* ring */}
        <circle cx="60" cy="64" r="30" />
        <circle cx="60" cy="64" r="26" strokeOpacity="0.5" />
        {/* flourishes */}
        <path d="M30 64 C16 56 12 70 22 74 C14 80 26 86 32 76" fill="none" />
        <path d="M90 64 C104 56 108 70 98 74 C106 80 94 86 88 76" fill="none" />
      </g>
      {/* monogram */}
      <text
        x="60"
        y="73"
        textAnchor="middle"
        fontFamily="var(--font-cinzel), serif"
        fontWeight="600"
        fontSize="26"
        fill="url(#crestGold)"
        letterSpacing="-1"
      >
        DSF
      </text>
    </svg>
  );
}
