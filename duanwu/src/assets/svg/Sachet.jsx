const PATTERN_PATHS = {
  plain: null,
  cloud: 'M20 50 q12 -16 24 0 q12 16 24 0 M16 70 q12 -14 24 0 q12 14 24 0',
  phoenix: 'M44 30 q18 8 26 28 M44 30 q-18 8 -26 28 M44 50 l-6 14 M44 50 l6 14',
  lotus: 'M44 30 q12 4 12 18 q0 12 -12 18 q-12 -6 -12 -18 q0 -14 12 -18 z M30 56 q8 -4 14 0 q6 -4 14 0',
}

export function Sachet({
  size = 200,
  bodyColor = '#c8102e',
  bodyAccent = '#7a0a1c',
  pattern = 'cloud',
  patternColor = '#ffd700',
  tasselColor = '#d4a017',
  cordColor = '#2e7d32',
  className,
  innerRef,
}) {
  const patternPath = PATTERN_PATHS[pattern]
  return (
    <svg width={size} viewBox="0 0 100 160" className={className} role="img" aria-label="香囊" ref={innerRef}>
      <defs>
        <linearGradient id="sachetBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bodyColor}/>
          <stop offset="100%" stopColor={bodyAccent}/>
        </linearGradient>
        <radialGradient id="sachetShine" cx="40%" cy="40%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.4)"/>
          <stop offset="80%" stopColor="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>

      <path d="M50 16 C 30 16 18 4 18 4" stroke={cordColor} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M50 16 C 70 16 82 4 82 4" stroke={cordColor} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <circle cx="50" cy="16" r="3" fill={cordColor}/>

      <rect x="38" y="18" width="24" height="6" rx="2" fill="#d4a017" stroke="#9a7212" strokeWidth="0.8"/>

      <path
        d="M22 32 Q22 24 32 24 L68 24 Q78 24 78 32 L80 96 Q80 116 50 130 Q20 116 20 96 Z"
        fill="url(#sachetBody)"
        stroke={bodyAccent}
        strokeWidth="1.4"
      />
      <path
        d="M22 32 Q22 24 32 24 L68 24 Q78 24 78 32 L80 96 Q80 116 50 130 Q20 116 20 96 Z"
        fill="url(#sachetShine)"
        stroke="none"
      />

      {patternPath && (
        <g stroke={patternColor} strokeWidth="1.6" fill="none" opacity=".9">
          <path d={patternPath} />
        </g>
      )}

      <g stroke={tasselColor} strokeWidth="1.6" strokeLinecap="round">
        <line x1="46" y1="128" x2="44" y2="152"/>
        <line x1="50" y1="129" x2="50" y2="156"/>
        <line x1="54" y1="128" x2="56" y2="152"/>
        <line x1="42" y1="128" x2="38" y2="150"/>
        <line x1="58" y1="128" x2="62" y2="150"/>
      </g>
      <rect x="42" y="125" width="16" height="5" rx="1.5" fill={tasselColor} stroke="#8a6b14" strokeWidth="0.6"/>
    </svg>
  )
}
