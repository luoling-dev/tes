import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { QuYuanSilhouette } from '../../../assets/svg/QuYuanSilhouette'
import { useInView } from '../../../hooks/useInView'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './QuYuanStory.module.css'

export function QuYuanStory() {
  const { t } = useTranslation('origin')
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.1 })
  const paragraphs = t('story.paragraphs', { returnObjects: true })

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.grid}>
        <motion.div
          className={styles.figure}
          initial={reduced ? false : { opacity: 0, x: -20 }}
          animate={reduced || inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <QuYuanSilhouette size={260} />
          <div className={styles.water} aria-hidden="true">
            <svg viewBox="0 0 240 60">
              <path d="M0 30 q30 -10 60 0 t60 0 t60 0 t60 0" stroke="rgba(26,26,26,.3)" strokeWidth="1.2" fill="none"/>
              <path d="M0 42 q30 -8 60 0 t60 0 t60 0 t60 0" stroke="rgba(26,26,26,.22)" strokeWidth="1" fill="none"/>
              <path d="M0 52 q30 -6 60 0 t60 0 t60 0 t60 0" stroke="rgba(26,26,26,.16)" strokeWidth="0.8" fill="none"/>
            </svg>
          </div>
        </motion.div>

        <PaperPanel withSeal sealText="忠" className={styles.story}>
          <h2 className={styles.heading}>{t('story.heading')}</h2>
          {Array.isArray(paragraphs) && paragraphs.map((p, i) => (
            <motion.p
              key={i}
              className={styles.para}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={reduced || inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
            >
              {p}
            </motion.p>
          ))}
          <blockquote className={styles.quote}>
            <span className={styles.quoteText}>{t('story.quote')}</span>
            <span className={styles.quoteFrom}>{t('story.quoteFrom')}</span>
          </blockquote>
        </PaperPanel>
      </div>
    </section>
  )
}
