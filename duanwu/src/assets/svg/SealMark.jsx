export function SealMark({ size = 48, text = '端', color = '#c8102e', textColor = '#faf5e6', className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      className={className}
      role="img"
      aria-label={text}
    >
      <defs>
        <pattern id={`sealNoise-${text}`} width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill={color} />
          <circle cx="1.5" cy="1.5" r="0.6" fill="rgba(255,255,255,0.18)" />
        </pattern>
      </defs>
      <rect x="3" y="3" width="54" height="54" rx="7" fill={`url(#sealNoise-${text})`} stroke={color} strokeWidth="1.5" />
      <rect x="6" y="6" width="48" height="48" rx="5" fill="none" stroke={textColor} strokeOpacity="0.4" strokeWidth="0.8" />
      <text
        x="30"
        y="30"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Ma Shan Zheng','Noto Serif SC',serif"
        fontSize="34"
        fontWeight="700"
        fill={textColor}
      >
        {text}
      </text>
    </svg>
  )
}
