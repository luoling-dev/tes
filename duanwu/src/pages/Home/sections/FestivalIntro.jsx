import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Card } from '../../../components/ui/Card'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { useInView } from '../../../hooks/useInView'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './FestivalIntro.module.css'

export function FestivalIntro() {
  const { t } = useTranslation('home')
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.2 })
  const cards = t('intro.cards', { returnObjects: true })

  return (
    <section className={styles.section} ref={ref}>
      <SectionHeading
        eyebrow={t('intro.eyebrow')}
        title={t('intro.title')}
        subtitle={t('intro.subtitle')}
      />

      <motion.div
        className={styles.grid}
        initial={reduced ? false : 'hidden'}
        animate={reduced || inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.12 } }, hidden: {} }}
      >
        {Array.isArray(cards) && cards.map((c, i) => (
          <motion.div
            key={`${c.title}-${i}`}
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card accent={i === 0 ? 'red' : i === 1 ? 'jade' : 'gold'} className={styles.card}>
              <div className={styles.index}>{['一', '二', '三'][i]}</div>
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <p className={styles.cardBody}>{c.body}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
