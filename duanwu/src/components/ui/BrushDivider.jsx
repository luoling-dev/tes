import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'
import styles from './BrushDivider.module.css'

export function BrushDivider({ width = 220, color = 'var(--color-vermillion)', className, animated = true }) {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.4 })

  const shouldAnimate = animated && !reduced

  return (
    <span ref={ref} className={cn(styles.wrap, className)} aria-hidden="true">
      <svg viewBox="0 0 240 18" width={width} height={(width / 240) * 18} preserveAspectRatio="xMidYMid meet">
        <motion.path
          d="M4 12 C 40 4 80 18 130 8 S 220 4 236 10"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={shouldAnimate ? (inView ? { pathLength: 1, opacity: 1 } : {}) : { pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  )
}
