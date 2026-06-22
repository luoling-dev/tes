import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { useInView } from '../../../hooks/useInView'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './Timeline.module.css'

export function Timeline() {
  const { t } = useTranslation('origin')
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.05 })
  const items = t('timeline.items', { returnObjects: true })

  return (
    <section className={styles.section} ref={ref}>
      <SectionHeading
        eyebrow={t('timeline.subheading')}
        title={t('timeline.heading')}
        align="center"
      />

      <ol className={styles.list}>
        {Array.isArray(items) && items.map((it, i) => (
          <motion.li
            key={`${it.era}-${i}`}
            className={styles.item}
            initial={reduced ? false : { opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
            animate={reduced || inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            data-side={i % 2 === 0 ? 'left' : 'right'}
          >
            <div className={styles.node}>
              <span className={styles.dot} aria-hidden="true" />
            </div>
            <div className={styles.card}>
              <p className={styles.era}>{it.era} <span className={styles.date}>· {it.date}</span></p>
              <h3 className={styles.title}>{it.title}</h3>
              <p className={styles.body}>{it.body}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
