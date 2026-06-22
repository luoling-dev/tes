export function FiveColorThreads({ size = 120, className }) {
  const colors = ['#3b6ea5', '#c8102e', '#d4a017', '#f7f0e2', '#1a1a1a']
  return (
    <svg width={size} viewBox="0 0 120 80" className={className} role="img" aria-label="五色丝线">
      {colors.map((c, i) => (
        <path
          key={i}
          d={`M10 ${20 + i * 8} Q 40 ${10 + i * 8} 60 ${28 + i * 8} T 110 ${30 + i * 8}`}
          stroke={c}
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          opacity={c === '#f7f0e2' ? 0.95 : 1}
        />
      ))}
    </svg>
  )
}
