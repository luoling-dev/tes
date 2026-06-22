export function DragonBoat({ width = 220, bodyColor = '#c8102e', accentColor = '#ffd700', className }) {
  return (
    <svg width={width} viewBox="0 0 320 120" className={className} role="img" aria-label="龙舟">
      <defs>
        <linearGradient id="boatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bodyColor}/>
          <stop offset="100%" stopColor="#7a0a1c"/>
        </linearGradient>
      </defs>
      <path d="M30 80 Q40 100 90 100 L240 100 Q295 100 305 80 Q295 88 240 88 L90 88 Q40 88 30 80 Z" fill="url(#boatGrad)" stroke="#3a0410" strokeWidth="2"/>
      <path d="M50 80 L290 80" stroke={accentColor} strokeWidth="2"/>
      <g fill="#3a0410">
        <path d="M30 80 q-15 -10 -15 -25 q0 -12 12 -18 q3 -2 6 -1 q3 1 3 4 q0 4 -3 6 q-6 4 -6 10 q0 10 14 18 z"/>
        <circle cx="20" cy="58" r="3" fill={accentColor}/>
        <path d="M22 64 q4 0 6 -4 q-2 6 -8 6 z" fill={accentColor}/>
        <path d="M14 70 q4 2 8 0" stroke={accentColor} strokeWidth="1.2" fill="none"/>
      </g>
      <path d="M305 80 q12 -4 12 -14 q0 -8 -8 -12 q4 6 4 12 q0 8 -8 14 z" fill="#3a0410"/>
      <g stroke="#3a0410" strokeWidth="3" strokeLinecap="round">
        <line x1="80" y1="58" x2="95" y2="40"/>
        <line x1="110" y1="58" x2="125" y2="40"/>
        <line x1="140" y1="58" x2="155" y2="40"/>
        <line x1="170" y1="58" x2="185" y2="40"/>
        <line x1="200" y1="58" x2="215" y2="40"/>
        <line x1="230" y1="58" x2="245" y2="40"/>
      </g>
      <g fill="#2d2520">
        <circle cx="88" cy="38" r="6"/>
        <circle cx="118" cy="38" r="6"/>
        <circle cx="148" cy="38" r="6"/>
        <circle cx="178" cy="38" r="6"/>
        <circle cx="208" cy="38" r="6"/>
        <circle cx="238" cy="38" r="6"/>
      </g>
      <ellipse cx="160" cy="64" rx="40" ry="6" fill={accentColor} opacity=".7"/>
      <rect x="155" y="44" width="10" height="22" fill="#3a0410"/>
      <circle cx="160" cy="38" r="8" fill="#3a0410"/>
    </svg>
  )
}
