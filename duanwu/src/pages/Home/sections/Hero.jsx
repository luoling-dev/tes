import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../components/ui/Button'
import { ZongziClosed } from '../../../assets/svg/ZongziClosed'
import { DragonBoat } from '../../../assets/svg/DragonBoat'
import { SealMark } from '../../../assets/svg/SealMark'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { Countdown } from './Countdown'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useTranslation('home')
  const reduced = useReducedMotion()

  const swayBoat = reduced ? {} : { y: [0, -8, 0], rotate: [0, 1.5, 0] }
  const swayZongzi = reduced ? {} : { y: [0, 6, 0], rotate: [0, -2, 0] }

  return (
    <section className={styles.hero} aria-label={t('hero.title')}>
      <div className={styles.inner}>
        <motion.p
          className={styles.eyebrow}
          initial={reduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {t('hero.eyebrow')}
        </motion.p>

        <div className={styles.titleWrap}>
          <motion.h1
            className={styles.title}
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {t('hero.title')}
          </motion.h1>

          <svg className={styles.brush} viewBox="0 0 480 30" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M10 20 C 80 4 200 26 260 12 S 440 4 470 16"
              stroke="var(--color-vermillion)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>

        <motion.p
          className={styles.subtitle}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          {t('hero.subtitle')}
        </motion.p>

        <Countdown />

        <motion.p
          className={styles.intro}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
        >
          {t('hero.intro')}
        </motion.p>

        <motion.div
          className={styles.ctas}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <Button to="/customs" variant="primary" size="lg">
            {t('hero.ctaExplore')}
          </Button>
          <Button to="/games" variant="ghost" size="lg">
            {t('hero.ctaPlay')}
          </Button>
        </motion.div>
      </div>

      <motion.div
        className={styles.zongziWrap}
        animate={swayZongzi}
        transition={reduced ? {} : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <ZongziClosed size={170} />
      </motion.div>

      <motion.div
        className={styles.boatWrap}
        animate={swayBoat}
        transition={reduced ? {} : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <DragonBoat width={260} />
      </motion.div>

      <motion.div
        className={styles.seal}
        initial={reduced ? false : { scale: 0.4, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 8 }}
        transition={{ type: 'spring', stiffness: 240, damping: 14, delay: 1.2 }}
        aria-hidden="true"
      >
        <SealMark size={64} text="福" />
      </motion.div>
    </section>
  )
}
