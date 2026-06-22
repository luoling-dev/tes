export function MugwortLeaf({ size = 96, className }) {
  return (
    <svg width={size} viewBox="0 0 80 120" className={className} role="img" aria-label="艾叶">
      <defs>
        <linearGradient id="mugGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fb98a"/>
          <stop offset="100%" stopColor="#3b6e3f"/>
        </linearGradient>
      </defs>
      <path
        d="M40 4 C 64 24 70 60 40 116 C 10 60 16 24 40 4 Z"
        fill="url(#mugGrad)"
        stroke="#1f5c25"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M40 8 L40 110" stroke="#1f5c25" strokeWidth="1" opacity=".6"/>
      <path d="M40 30 L20 40 M40 50 L18 56 M40 70 L22 74 M40 88 L26 92" stroke="#1f5c25" strokeWidth="0.8" opacity=".5"/>
      <path d="M40 30 L60 40 M40 50 L62 56 M40 70 L58 74 M40 88 L54 92" stroke="#1f5c25" strokeWidth="0.8" opacity=".5"/>
    </svg>
  )
}
