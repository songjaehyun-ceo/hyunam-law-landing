import { useState } from 'react';

export default function Logo({ className = '' }) {
  const [fallback, setFallback] = useState(false);

  if (fallback) {
    return <LogoSvg className={className} />;
  }

  return (
    <img
      src="/logo.png"
      alt="법무법인 현암"
      className={className}
      onError={() => setFallback(true)}
    />
  );
}

// SVG fallback — used automatically if /logo.png is not present yet.
// Drop your real logo as `public/logo.png` and this fallback disappears.
export function LogoSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 86"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="법무법인 현암"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id="brushRough" x="-15%" y="-25%" width="130%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="11" />
        </filter>
      </defs>

      <text
        x="0"
        y="32"
        fontFamily='"Black Han Sans", Pretendard, sans-serif'
        fontWeight="800"
        fontSize="32"
        letterSpacing="-1"
        fill="#1a2451"
      >
        법무
      </text>
      <text
        x="0"
        y="72"
        fontFamily='"Black Han Sans", Pretendard, sans-serif'
        fontWeight="800"
        fontSize="32"
        letterSpacing="-1"
        fill="#1a2451"
      >
        법인
      </text>

      <g filter="url(#brushRough)">
        <path
          d="M 92 6 L 250 4 L 256 22 L 252 50 L 256 74 L 248 82 L 110 80 L 90 78 L 84 60 L 88 32 L 86 14 Z"
          fill="#1a2451"
        />
      </g>
      <text
        x="170"
        y="62"
        textAnchor="middle"
        fontFamily='"Gaegu", "Black Han Sans", Pretendard, sans-serif'
        fontWeight="700"
        fontSize="46"
        letterSpacing="-2"
        fill="#ffffff"
      >
        현암
      </text>
    </svg>
  );
}
