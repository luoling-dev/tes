import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import styles from './FloatingShapes.module.css'

const SHAPES = [
  { type: 'circle', color: 'coral', size: 120, x: '8%', y: '12%', delay: 0, dur: 14 },
  { type: 'circle', color: 'gold', size: 80, x: '92%', y: '20%', delay: 2, dur: 12 },
  { type: 'square', color: 'mint', size: 60, x: '6%', y: '70%', delay: 1, dur: 16 },
  { type: 'circle', color: 'sky', size: 100, x: '88%', y: '78%', delay: 3, dur: 15 },
  { type: 'square', color: 'lavender', size: 70, x: '50%', y: '5%', delay: 0.5, dur: 18 },
  { type: 'circle', color: 'coral', size: 40, x: '78%', y: '45%', delay: 1.5, dur: 11 },
  { type: 'square', color: 'gold', size: 50, x: '18%', y: '90%', delay: 2.5, dur: 13 },
]

export function FloatingShapes() {
  const reduced = useReducedMotion()
  if (reduced) return null

  return (
    <div className={styles.layer} aria-hidden="true">
      {SHAPES.map((shape, i) => (
        <motion.div
          key={i}
          className={`${styles.shape} ${styles[shape.color]} ${styles[shape.type]}`}
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: shape.type === 'square' ? [0, 45, 0] : [0, 180, 360],
          }}
          transition={{
            duration: shape.dur,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
