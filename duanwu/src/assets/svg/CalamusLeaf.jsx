export function CalamusLeaf({ size = 96, className }) {
  return (
    <svg width={size} viewBox="0 0 60 140" className={className} role="img" aria-label="菖蒲">
      <defs>
        <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5fa863"/>
          <stop offset="100%" stopColor="#2e7d32"/>
        </linearGradient>
      </defs>
      <path d="M30 4 L34 134 L26 134 Z" fill="url(#calGrad)" stroke="#1f5c25" strokeWidth="1.4"/>
      <path d="M30 4 L30 134" stroke="#1f5c25" strokeWidth="0.8" opacity=".6"/>
      <path d="M30 4 Q44 30 38 70 Q34 100 30 134" stroke="#1f5c25" strokeWidth="0.6" fill="none" opacity=".4"/>
    </svg>
  )
}
