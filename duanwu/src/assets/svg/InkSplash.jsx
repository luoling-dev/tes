export function InkSplash({ size = 60, color = '#1a1a1a', variant = 1, className }) {
  const paths = {
    1: 'M30 8 q14 4 18 18 q2 14 -10 22 q-12 6 -22 -4 q-8 -10 -2 -22 q6 -10 16 -14 z',
    2: 'M30 6 q18 8 16 24 q-2 14 -18 18 q-16 2 -20 -14 q-2 -14 8 -22 q6 -6 14 -6 z',
    3: 'M28 10 q16 0 18 14 q4 14 -8 20 q-12 6 -22 -2 q-12 -10 -4 -22 q6 -10 16 -10 z',
  }
  return (
    <svg width={size} viewBox="0 0 60 60" className={className} aria-hidden="true">
      <path d={paths[variant] || paths[1]} fill={color} opacity=".8"/>
      <circle cx="48" cy="14" r="2" fill={color} opacity=".5"/>
      <circle cx="12" cy="50" r="1.5" fill={color} opacity=".4"/>
    </svg>
  )
}
