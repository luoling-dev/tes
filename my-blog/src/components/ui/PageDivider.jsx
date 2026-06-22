import { motion } from 'framer-motion'
import { useInView } from '../../../hooks/useInView.js'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import styles from './PageDivider.module.css'

export function PageDivider() {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.5 })
  const trigger = reduced || inView

  return (
    <motion.div
      ref={ref}
      className={styles.divider}
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0 }}
      animate={trigger ? { opacity: 0.3, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 400 12" width="100%" preserveAspectRatio="xMidYMid meet">
        <path
          d="M2 8 Q 50 2 100 6 T 200 4 T 300 8 T 400 3"
          stroke="var(--color-coral)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  )
}
