import { useId } from 'react';

/**
 * The app's own emblem: a basketball inside a navy seal. Deliberately not the
 * NBA or 2K logo (both are registered trademarks).
 */
export function EraEmblem({ size = 96, className = '' }: { size?: number; className?: string }) {
  const pathId = `emblem-ring-${useId().replace(/:/g, '')}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="NBA 2K Eras · Franchise Guide"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <path id={pathId} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle cx="100" cy="100" r="97" fill="#13233f" stroke="#e8772e" strokeWidth="3" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#e8772e" strokeWidth="1.5" opacity=".7" />
      <text fontFamily="'Barlow Condensed', sans-serif" fontWeight="700" fontSize="17" letterSpacing="3.2" fill="#f4e9d4">
        <textPath href={`#${pathId}`} startOffset="3%">
          FRANCHISE GUIDE ★ 1983 — 2025 ★ ERAS ★
        </textPath>
      </text>
      <circle cx="100" cy="100" r="54" fill="#e8772e" />
      <g fill="none" stroke="#13233f" strokeWidth="3.2" strokeLinecap="round">
        <path d="M46,100 H154" />
        <path d="M100,46 V154" />
        <path d="M62,62 Q86,100 62,138" />
        <path d="M138,62 Q114,100 138,138" />
      </g>
      <rect x="64" y="88" width="72" height="24" rx="4" fill="#13233f" />
      <text
        x="100"
        y="107"
        textAnchor="middle"
        fontFamily="'Barlow Condensed', sans-serif"
        fontWeight="800"
        fontSize="21"
        letterSpacing="1.5"
        fill="#f4e9d4"
      >
        2K ERAS
      </text>
    </svg>
  );
}
