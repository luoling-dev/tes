import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Card } from '../../../components/ui/Card'
import { Modal } from '../../../components/ui/Modal'
import { useInView } from '../../../hooks/useInView'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './RegionList.module.css'

const ACCENT_FALLBACK = ['red', 'gold', 'jade', 'rice']

export function RegionList() {
  const { t } = useTranslation('regions')
  const reduced = useReducedMotion()
  const [ref, inView] = useInView({ threshold: 0.05 })
  const [open, setOpen] = useState(null)
  const items = t('items', { returnObjects: true })

  return (
    <>
      <section ref={ref} className={styles.section} aria-label={t('page.title')}>
        <motion.ul
          className={styles.grid}
          initial={reduced ? false : 'hidden'}
          animate={reduced || inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.07 } }, hidden: {} }}
        >
          {Array.isArray(items) && items.map((it, i) => (
            <motion.li
              key={it.key}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card
                as="button"
                type="button"
                accent={it.accent || ACCENT_FALLBACK[i % ACCENT_FALLBACK.length]}
                interactive
                onClick={() => setOpen(it)}
                className={styles.card}
                aria-haspopup="dialog"
              >
                <div className={styles.seal} aria-hidden="true">
                  <span className={styles.sealChar}>{it.icon || it.name?.slice(0, 1)}</span>
                </div>
                <p className={styles.tag}>{it.tag}</p>
                <h3 className={styles.name}>{it.name}</h3>
                <p className={styles.blurb}>{it.blurb}</p>
                <ul className={styles.bullets}>
                  {it.customs?.slice(0, 3).map((c, ci) => (
                    <li key={ci}>{c.split('：')[0].split(':')[0]}</li>
                  ))}
                </ul>
                <span className={styles.hint}>{t('modal.detailLabel')} →</span>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      <Modal open={Boolean(open)} onClose={() => setOpen(null)} title={open?.name}>
        {open && (
          <div className={styles.detail}>
            <div className={styles.detailHeader}>
              <div className={styles.detailSeal} aria-hidden="true">
                <span className={styles.sealChar}>{open.icon || open.name?.slice(0, 1)}</span>
              </div>
              <div>
                <p className={styles.detailTag}>{open.tag}</p>
                <h4 className={styles.detailName}>{open.name}</h4>
              </div>
            </div>
            <p className={styles.detailBody}>{open.detail}</p>
            <div className={styles.customsBlock}>
              <p className={styles.customsLabel}>{t('modal.customsLabel')}</p>
              <ul className={styles.customsList}>
                {open.customs?.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
