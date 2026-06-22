import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './InkSplashes.module.css'

const loop = (duration, delay) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: 'easeInOut',
})

export function InkSplashes() {
  const reduced = useReducedMotion()
  const tlAnim = reduced ? {} : { scale: [1, 1.04, 1], opacity: [1, 0.82, 1] }
  const brAnim = reduced ? {} : { scale: [1, 1.035, 1], opacity: [1, 0.84, 1] }
  const trAnim = reduced ? {} : { scale: [1, 1.06, 1], opacity: [0.7, 0.55, 0.7] }

  return (
    <div className={styles.layer} aria-hidden="true" data-reduced={reduced || undefined}>
      <motion.svg
        className={styles.tl}
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
        animate={tlAnim}
        transition={reduced ? {} : loop(11, 0)}
      >
        <defs>
          <radialGradient id="splashGrad1" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1a1a1a" stopOpacity="0.18"/>
            <stop offset="80%" stopColor="#1a1a1a" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <path d="M0,0 Q60,30 50,80 Q40,130 90,150 Q140,168 130,200 L0,200 Z" fill="url(#splashGrad1)"/>
        <circle cx="40" cy="40" r="3" fill="#1a1a1a" opacity="0.18"/>
        <circle cx="70" cy="20" r="2" fill="#1a1a1a" opacity="0.12"/>
      </motion.svg>

      <motion.svg
        className={styles.br}
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
        animate={brAnim}
        transition={reduced ? {} : loop(13, 2.5)}
      >
        <defs>
          <radialGradient id="splashGrad2" cx="70%" cy="70%" r="70%">
            <stop offset="0%" stopColor="#c8102e" stopOpacity="0.14"/>
            <stop offset="80%" stopColor="#c8102e" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <path d="M200,200 Q140,170 150,120 Q160,70 110,50 Q60,32 70,0 L200,0 Z" fill="url(#splashGrad2)"/>
        <circle cx="160" cy="160" r="3" fill="#c8102e" opacity="0.2"/>
        <circle cx="130" cy="180" r="2" fill="#c8102e" opacity="0.14"/>
      </motion.svg>

      <motion.svg
        className={styles.tr}
        viewBox="0 0 160 160"
        animate={trAnim}
        transition={reduced ? {} : loop(9, 1.2)}
      >
        <path d="M120 20 q-30 -10 -50 20 q-22 30 10 50" stroke="#1a1a1a" strokeOpacity="0.18" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </motion.svg>
    </div>
  )
}
