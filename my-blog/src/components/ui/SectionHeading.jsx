import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView.js'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import { cn } from '../../utils/cn.js'
import styles from './SectionHeading.module.css'

export function SectionHeading({ title, subtitle, align = 'center', className }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const reduced = useReducedMotion()

  const trigger = reduced || inView

  return (
    <div ref={ref} className={cn(styles.heading, styles[align], className)}>
      {subtitle && (
        <motion.p
          className={styles.subtitle}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        className={styles.title}
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.h2>
      <motion.div
        className={styles.underline}
        initial={reduced ? false : { scaleX: 0 }}
        animate={trigger ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
    </div>
  )
}
