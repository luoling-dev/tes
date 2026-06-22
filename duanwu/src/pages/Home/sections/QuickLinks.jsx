import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChevronRight } from 'lucide-react'
import { Card } from '../../../components/ui/Card'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { useInView } from '../../../hooks/useInView'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './QuickLinks.module.css'

export function QuickLinks() {
  const { t } = useTranslation('home')
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.15 })
  const items = t('quickLinks.items', { returnObjects: true })

  return (
    <section className={styles.section} ref={ref}>
      <SectionHeading
        eyebrow={t('quickLinks.eyebrow')}
        title={t('quickLinks.title')}
        subtitle={t('quickLinks.subtitle')}
      />
      <motion.div
        className={styles.grid}
        initial={reduced ? false : 'hidden'}
        animate={reduced || inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
      >
        {Array.isArray(items) && items.map((it, i) => (
          <motion.div
            key={it.to}
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card as={Link} to={it.to} accent={['red', 'gold', 'jade', 'rice'][i % 4]} interactive className={styles.card}>
              <h3 className={styles.cardTitle}>{it.title}</h3>
              <p className={styles.cardDesc}>{it.desc}</p>
              <span className={styles.cardArrow}>
                <ChevronRight size={18} aria-hidden="true" />
              </span>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
