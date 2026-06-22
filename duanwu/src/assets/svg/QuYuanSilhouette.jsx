export function QuYuanSilhouette({ size = 220, className }) {
  return (
    <svg width={size} viewBox="0 0 220 320" className={className} role="img" aria-label="屈原">
      <defs>
        <linearGradient id="quYuanInk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1a1a" stopOpacity=".85"/>
          <stop offset="100%" stopColor="#1a1a1a" stopOpacity=".55"/>
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="rgba(212,160,23,0.18)"/>
          <stop offset="100%" stopColor="rgba(212,160,23,0)"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="120" r="100" fill="url(#halo)"/>

      <path d="M110 40 C 95 40 86 56 88 72 C 88 80 96 88 110 90 C 124 88 132 80 132 72 C 134 56 125 40 110 40 Z" fill="url(#quYuanInk)"/>
      <path d="M88 60 q-6 12 -4 26 q12 -8 22 -6 q12 -4 22 6 q2 -14 -4 -26" fill="#1a1a1a" opacity=".7"/>

      <path d="M58 100 C 58 90 78 80 110 80 C 142 80 162 90 162 100 L 168 180 Q 170 220 156 254 L 130 314 L 90 314 L 64 254 Q 50 220 52 180 Z" fill="url(#quYuanInk)"/>

      <path d="M58 110 C 70 130 88 138 110 134 C 132 138 150 130 162 110" stroke="#1a1a1a" strokeWidth="1.4" fill="none" opacity=".75"/>
      <path d="M110 92 L 110 314" stroke="#1a1a1a" strokeWidth="1.2" opacity=".25"/>
      <path d="M58 180 q40 -12 104 0" stroke="#1a1a1a" strokeWidth="1" fill="none" opacity=".25"/>
      <path d="M58 220 q40 -10 104 0" stroke="#1a1a1a" strokeWidth="1" fill="none" opacity=".22"/>
      <path d="M64 254 q40 -10 92 0" stroke="#1a1a1a" strokeWidth="1" fill="none" opacity=".22"/>

      <g stroke="#1a1a1a" strokeWidth="1.4" fill="none" opacity=".55">
        <path d="M40 280 q40 -10 60 10 q24 16 70 -8"/>
        <path d="M30 296 q50 -8 80 12 q26 14 80 -10"/>
        <path d="M50 312 q50 -8 60 6"/>
      </g>
    </svg>
  )
}
