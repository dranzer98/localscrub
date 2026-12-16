/** Format-strip mark from the LocalScrub wordmark (image/video/audio/text + eraser). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="18" width="36" height="36" rx="8" fill="#8952B9" />
      <path d="M22 28l10 14H12l10-14z" fill="#fff" />

      <rect x="44" y="18" width="36" height="36" rx="8" fill="#3078D4" />
      <path d="M56 28v16l14-8-14-8z" fill="#fff" />

      <rect x="84" y="18" width="36" height="36" rx="8" fill="#69AC4E" />
      <rect x="92" y="34" width="3.5" height="8" rx="1.75" fill="#fff" />
      <rect x="98" y="30" width="3.5" height="16" rx="1.75" fill="#fff" />
      <rect x="104" y="26" width="3.5" height="24" rx="1.75" fill="#fff" />
      <rect x="110" y="31" width="3.5" height="14" rx="1.75" fill="#fff" />
      <rect x="116" y="28" width="3.5" height="20" rx="1.75" fill="#fff" />

      <rect x="124" y="18" width="36" height="36" rx="8" fill="#F4851D" />
      <text
        x="142"
        y="43"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="22"
        fontWeight="700"
        fill="#fff"
      >
        T
      </text>
      <path d="M152 18h8v36h-8c2-6 4-12 2-18 3-6 1-12-2-18z" fill="#fff" opacity="0.35" />

      <g transform="translate(168 8) rotate(38)">
        <rect x="0" y="0" width="28" height="48" rx="7" fill="#129DA1" />
        <rect x="0" y="10" width="28" height="12" rx="2" fill="#fff" />
        <path d="M6 4h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      </g>

      <circle cx="186" cy="14" r="2.2" fill="#3C4048" opacity="0.55" />
      <circle cx="196" cy="22" r="1.6" fill="#3C4048" opacity="0.4" />
      <circle cx="202" cy="12" r="1.8" fill="#129DA1" opacity="0.7" />
      <circle cx="208" cy="28" r="2" fill="#3C4048" opacity="0.35" />
      <circle cx="198" cy="36" r="1.4" fill="#129DA1" opacity="0.55" />
      <circle cx="212" cy="18" r="1.2" fill="#3C4048" opacity="0.3" />
      <circle cx="190" cy="42" r="1.5" fill="#3C4048" opacity="0.25" />
    </svg>
  )
}
