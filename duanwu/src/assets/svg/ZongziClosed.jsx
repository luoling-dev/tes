export function ZongziClosed({ size = 180, wrapColor = '#3fa148', wrapColorDark = '#1f5c25', threadColor = '#c8102e', className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className={className} role="img" aria-label="粽子">
      <defs>
        <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wrapColor}/>
          <stop offset="100%" stopColor={wrapColorDark}/>
        </linearGradient>
        <linearGradient id="leafShine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.35)"/>
          <stop offset="60%" stopColor="rgba(255,255,255,0)"/>
        </linearGradient>
      </defs>
      <g transform="translate(0,8)">
        <path d="M100 24 L172 158 L28 158 Z" fill="url(#leafGrad)" stroke={wrapColorDark} strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M100 24 L100 158" stroke={wrapColorDark} strokeWidth="1.6" opacity=".55"/>
        <path d="M55 110 L145 110" stroke={wrapColorDark} strokeWidth="1.2" opacity=".4"/>
        <path d="M70 80 L130 80" stroke={wrapColorDark} strokeWidth="1" opacity=".3"/>
        <path d="M100 24 L172 158 L100 158 Z" fill="url(#leafShine)"/>
        <g stroke={threadColor} strokeWidth="4" strokeLinecap="round" fill="none">
          <line x1="40" y1="110" x2="160" y2="110"/>
          <line x1="55" y1="135" x2="145" y2="135"/>
          <line x1="100" y1="50" x2="100" y2="158"/>
        </g>
        <circle cx="100" cy="110" r="5.5" fill="#ffd700" stroke={threadColor} strokeWidth="1.8"/>
      </g>
    </svg>
  )
}
