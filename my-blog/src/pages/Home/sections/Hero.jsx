import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { profile } from '../../../data/profile.js'
import { TypeWriter } from '../../../components/ui/TypeWriter.jsx'
import { useReducedMotion } from '../../../hooks/useReducedMotion.js'
import styles from './Hero.module.css'

export function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll({ target: null, offset: ['start start', 'end start'] })
  const parallaxY = useTransform(scrollY, [0, 600], [0, 80])
  const parallaxOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className={styles.hero} aria-label="个人简介首屏">
      <div className={styles.inner}>
        <motion.div
          className={styles.avatarWrap}
          style={{ y: parallaxY, opacity: parallaxOpacity }}
          initial={reduced ? false : { opacity: 0, scale: 0.6, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className={styles.avatarHalo}
            aria-hidden="true"
            animate={reduced ? {} : { scale: [1, 1.06, 1], rotate: [0, 4, 0] }}
            transition={reduced ? {} : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.img
            src={profile.avatar}
            alt={`${profile.name} 的头像`}
            className={styles.avatar}
            animate={reduced ? {} : { y: [0, -8, 0] }}
            transition={reduced ? {} : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className={styles.avatarBadge}
            initial={reduced ? false : { scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 12 }}
            transition={{ type: 'spring', stiffness: 240, damping: 14, delay: 0.7 }}
            aria-hidden="true"
          >
            👋
          </motion.span>
        </motion.div>

        <motion.p
          className={styles.greeting}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {profile.hero.greeting}
          <span className={styles.name}>{profile.name}</span>
        </motion.p>

        <motion.div
          className={styles.typedWrap}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <TypeWriter phrases={profile.hero.typed} className={styles.typed} />
        </motion.div>

        <motion.p
          className={styles.intro}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {profile.hero.intro}
        </motion.p>

        <motion.button
          type="button"
          onClick={scrollToAbout}
          className={styles.scrollHint}
          aria-label="向下滚动到关于我"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <span>向下看看</span>
          <motion.span
            className={styles.scrollIcon}
            aria-hidden="true"
            animate={reduced ? {} : { y: [0, 6, 0] }}
            transition={reduced ? {} : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} />
          </motion.span>
        </motion.button>
      </div>
    </section>
  )
}
