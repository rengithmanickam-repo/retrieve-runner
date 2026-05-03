export function Logo() {
  return (
    <div className="rr-logo-wrap" aria-label="RetrieveRUNNER">
      <svg
        className="rr-logo"
        viewBox="0 0 320 140"
        role="img"
        aria-labelledby="rr-logo-title"
      >
        <title id="rr-logo-title">RetrieveRUNNER — RR warehouse mark</title>
        <defs>
          <linearGradient id="neon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5cff8a" />
            <stop offset="100%" stopColor="#00d4aa" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width="320" height="140" rx="12" fill="#1a1510" />
        <rect x="8" y="8" width="304" height="124" rx="8" fill="#2d2418" stroke="#3d3428" strokeWidth="2" />
        {/* warehouse skylight */}
        <rect x="100" y="12" width="120" height="6" rx="2" fill="#4a5568" opacity="0.5" />
        {/* shelves */}
        <g opacity="0.85">
          <rect x="20" y="28" width="70" height="8" fill="#453b32" />
          <rect x="20" y="44" width="70" height="8" fill="#453b32" />
          <rect x="20" y="60" width="70" height="8" fill="#453b32" />
          <rect x="228" y="28" width="72" height="8" fill="#453b32" />
          <rect x="228" y="44" width="72" height="8" fill="#453b32" />
          <rect x="228" y="60" width="72" height="8" fill="#453b32" />
        </g>
        {/* stylized athletic shoe (generic silhouette, not a trademark) */}
        <g transform="translate(138 42) rotate(-18 42 38)">
          <path
            d="M4 52 Q8 38 28 34 L76 26 Q96 22 112 38 L118 52 Q114 62 94 62 L34 62 Q12 62 4 52 Z"
            fill="#374151"
            stroke="#111827"
            strokeWidth="1.5"
          />
          <path
            d="M24 42 Q44 34 92 34"
            stroke="#6b7280"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx="106" cy="48" rx="10" ry="8" fill="#111827" />
          <path d="M4 54 L36 76 L56 74 L28 54 Z" fill="#1f2937" />
        </g>
        <text
          x="160"
          y="118"
          textAnchor="middle"
          fill="url(#neon)"
          fontFamily="system-ui, Segoe UI, sans-serif"
          fontWeight="800"
          fontSize="42"
          letterSpacing="6"
          filter="url(#glow)"
        >
          RR
        </text>
      </svg>
      <div className="rr-wordmark">
        <span className="rr-brand">Retrieve</span>
        <span className="rr-brand-accent">RUNNER</span>
      </div>
    </div>
  )
}
