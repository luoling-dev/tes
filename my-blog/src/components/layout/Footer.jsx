import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { profile } from '../../data/profile.js'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import styles from './Footer.module.css'

export function Footer() {
  const reduced = useReducedMotion()
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.line}>
          © {year} {profile.name} · 用
          <motion.span
            className={styles.heart}
            aria-hidden="true"
            animate={reduced ? {} : { scale: [1, 1.2, 1] }}
            transition={reduced ? {} : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart size={14} fill="currentColor" />
          </motion.span>
          记录生活
        </p>
        <p className={styles.tag}>{profile.tagline}</p>
      </div>
    </footer>
  )
}
