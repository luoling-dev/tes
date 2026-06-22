import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Card } from '../../../components/ui/Card'
import { Modal } from '../../../components/ui/Modal'
import { useInView } from '../../../hooks/useInView'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ZongziClosed } from '../../../assets/svg/ZongziClosed'
import { DragonBoat } from '../../../assets/svg/DragonBoat'
import { MugwortLeaf } from '../../../assets/svg/MugwortLeaf'
import { CalamusLeaf } from '../../../assets/svg/CalamusLeaf'
import { Sachet } from '../../../assets/svg/Sachet'
import { FiveColorThreads } from '../../../assets/svg/FiveColorThreads'
import { RealgarWine } from '../../../assets/svg/RealgarWine'
import styles from './CustomGrid.module.css'

const ICONS = {
  zongzi: () => <ZongziClosed size={92} />,
  boat: () => <DragonBoat width={150} />,
  mugwort: () => (
    <span style={{ display: 'inline-flex', gap: 4 }}>
      <MugwortLeaf size={68} />
      <CalamusLeaf size={56} />
    </span>
  ),
  sachet: () => <Sachet size={90} />,
  threads: () => <FiveColorThreads size={110} />,
  wine: () => <RealgarWine size={84} />,
}

export function CustomGrid() {
  const { t } = useTranslation('customs')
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
          variants={{ visible: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
        >
          {Array.isArray(items) && items.map((it, i) => {
            const Icon = ICONS[it.key]
            return (
              <motion.li
                key={it.key}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card
                  as="button"
                  type="button"
                  accent={['red', 'gold', 'jade', 'rice', 'red', 'gold'][i % 6]}
                  interactive
                  onClick={() => setOpen(it)}
                  className={styles.card}
                  aria-haspopup="dialog"
                >
                  <div className={styles.iconWrap}>{Icon ? <Icon /> : null}</div>
                  <p className={styles.tag}>{it.tag}</p>
                  <h3 className={styles.name}>{it.name}</h3>
                  <p className={styles.blurb}>{it.blurb}</p>
                  <span className={styles.hint}>{t('modal.originLabel')} →</span>
                </Card>
              </motion.li>
            )
          })}
        </motion.ul>
      </section>

      <Modal open={Boolean(open)} onClose={() => setOpen(null)} title={open?.name}>
        {open && (
          <div className={styles.detail}>
            <div className={styles.detailIcon}>
              {ICONS[open.key] && ICONS[open.key]()}
            </div>
            <p className={styles.detailTag}>{open.tag}</p>
            <p className={styles.detailBody}>{open.detail}</p>
            <div className={styles.detailTip}>
              <span className={styles.detailTipLabel}>{t('modal.tipLabel')}</span>
              <span>{open.tip}</span>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
