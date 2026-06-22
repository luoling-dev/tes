import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollProgress } from '../../hooks/useScrollProgress.js'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import styles from './BackToTop.module.css'

export function BackToTop() {
  const progress = useScrollProgress()
  const reduced = useReducedMotion()
  const show = progress > 0.15

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!show) return null

  return (
    <motion.button
      type="button"
      className={styles.btn}
      onClick={scrollToTop}
      aria-label="回到顶部"
      initial={reduced ? false : { opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.5, y: 20 }}
      whileHover={reduced ? {} : { scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.9 }}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </motion.button>
  )
}
