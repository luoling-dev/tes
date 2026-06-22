export function RealgarWine({ size = 120, className }) {
  return (
    <svg width={size} viewBox="0 0 120 160" className={className} role="img" aria-label="雄黄酒">
      <defs>
        <linearGradient id="gourdBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4a017"/>
          <stop offset="100%" stopColor="#8a6b14"/>
        </linearGradient>
      </defs>
      <path d="M60 8 q-8 0 -8 12 q0 8 8 10 q8 -2 8 -10 q0 -12 -8 -12 z" fill="#3a0410"/>
      <path d="M52 28 q0 12 16 12 q16 0 16 -12" fill="none" stroke="#3a0410" strokeWidth="1.4"/>
      <path d="M60 30 q-14 6 -14 22 q0 8 6 12 q-12 8 -12 24 q0 22 20 30 q20 -8 20 -30 q0 -16 -12 -24 q6 -4 6 -12 q0 -16 -14 -22 z" fill="url(#gourdBody)" stroke="#5a4310" strokeWidth="1.4"/>
      <ellipse cx="50" cy="60" rx="6" ry="4" fill="rgba(255,255,255,0.35)"/>
      <ellipse cx="42" cy="100" rx="8" ry="5" fill="rgba(255,255,255,0.25)"/>
      <path d="M60 30 q-12 12 -12 32 q0 14 12 24" fill="none" stroke="#5a4310" strokeWidth="0.8" opacity=".5"/>
      <path d="M40 130 q40 6 40 -8" stroke="#c8102e" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <circle cx="60" cy="142" r="4" fill="#c8102e"/>
    </svg>
  )
}
