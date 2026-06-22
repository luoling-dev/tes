import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const FILLING_COLOR = {
  jujube: '#7a1e1a',
  pork: '#a0552c',
  yolk: '#e8a200',
  bean: '#6b3a2a',
}

export function ZongziOpen({ size = 220, filling = 'pork', wrapColor = '#3fa148', wrapColorDark = '#1f5c25', className }) {
  const reduced = useReducedMotion()
  const fillingColor = FILLING_COLOR[filling] || FILLING_COLOR.pork
  const fillingColorLight = mix(fillingColor, '#fff', 0.55)

  const leaf = (d, deg, x, y, key, delay) => (
    <motion.path
      key={key}
      d={d}
      fill={`url(#openLeaf)`}
      stroke={wrapColorDark}
      strokeWidth="2"
      strokeLinejoin="round"
      initial={reduced ? false : { rotate: 0, x: 0, y: 0, opacity: 0 }}
      animate={reduced ? { opacity: 1 } : { rotate: deg, x, y, opacity: 1 }}
      transition={{ delay: reduced ? 0 : delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ originX: '100px', originY: '100px' }}
    />
  )

  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className={className} role="img" aria-label="打开的粽子">
      <defs>
        <linearGradient id="openLeaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wrapColor}/>
          <stop offset="100%" stopColor={wrapColorDark}/>
        </linearGradient>
        <radialGradient id="riceGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fff8e1"/>
          <stop offset="100%" stopColor="#e8d8a8"/>
        </radialGradient>
        <radialGradient id="fillingGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={fillingColorLight}/>
          <stop offset="100%" stopColor={fillingColor}/>
        </radialGradient>
      </defs>
      {leaf('M100 100 L160 0 L100 0 Z', -45, -36, -18, 'tl', 0)}
      {leaf('M100 100 L160 0 L200 60 Z', 45, 36, -18, 'tr', 0.08)}
      {leaf('M100 100 L200 60 L160 200 Z', 30, 28, 30, 'br', 0.16)}
      {leaf('M100 100 L40 200 L160 200 Z', -30, -28, 30, 'bl', 0.24)}

      <motion.g
        initial={reduced ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: reduced ? 0 : 0.36, type: 'spring', stiffness: 220, damping: 16 }}
        style={{ transformOrigin: '100px 100px' }}
      >
        <circle cx="100" cy="100" r="46" fill="url(#riceGrad)" stroke="#c9b78a" strokeWidth="1.5"/>
        {Array.from({ length: 30 }).map((_, i) => {
          const a = (i / 30) * Math.PI * 2
          const r = 8 + (i % 5) * 6
          const cx = 100 + Math.cos(a) * r
          const cy = 100 + Math.sin(a) * r
          return <circle key={`rice-${i}`} cx={cx} cy={cy} r="2" fill="#fff" opacity="0.4"/>
        })}
        <circle cx="100" cy="100" r="22" fill="url(#fillingGrad)" stroke={fillingColor} strokeWidth="1.5"/>
      </motion.g>
    </svg>
  )
}

function mix(hex, target, amount) {
  const a = parseInt(hex.slice(1), 16)
  const b = parseInt(target.replace('#', ''), 16)
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255
  const r = Math.round(ar * (1 - amount) + br * amount)
  const g = Math.round(ag * (1 - amount) + bg * amount)
  const bl = Math.round(ab * (1 - amount) + bb * amount)
  return `rgb(${r},${g},${bl})`
}
