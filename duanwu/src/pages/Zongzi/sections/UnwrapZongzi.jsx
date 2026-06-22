import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { Button } from '../../../components/ui/Button'
import { ZongziClosed } from '../../../assets/svg/ZongziClosed'
import { ZongziOpen } from '../../../assets/svg/ZongziOpen'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { cn } from '../../../utils/cn'
import styles from './UnwrapZongzi.module.css'

const FILLINGS = ['jujube', 'pork', 'yolk', 'bean']

export function UnwrapZongzi() {
  const { t } = useTranslation('zongzi')
  const reduced = useReducedMotion()
  const [opened, setOpened] = useState(false)
  const [filling, setFilling] = useState('pork')

  return (
    <section className={styles.section}>
      <SectionHeading
        eyebrow={t('unwrap.subheading')}
        title={t('unwrap.heading')}
        align="center"
      />
      <div className={styles.stage}>
        <button
          type="button"
          className={styles.target}
          onClick={() => setOpened((v) => !v)}
          aria-label={opened ? t('unwrap.wrap') : t('unwrap.cta')}
          aria-pressed={opened}
        >
          <AnimatePresence mode="wait" initial={false}>
            {opened ? (
              <motion.div
                key="open"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ZongziOpen size={240} filling={filling} />
                {!reduced && <Sparkles />}
              </motion.div>
            ) : (
              <motion.div
                key="closed"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: reduced ? 0 : 0.3 }}
              >
                <ZongziClosed size={200} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        <div className={styles.actions}>
          <Button variant="primary" size="lg" onClick={() => setOpened((v) => !v)}>
            {opened ? t('unwrap.wrap') : t('unwrap.cta')}
          </Button>
        </div>

        <div className={styles.fillings} role="radiogroup" aria-label={t('unwrap.fillingLabel')}>
          <p className={styles.fillingsLabel}>{t('unwrap.fillingLabel')}：</p>
          {FILLINGS.map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={filling === f}
              className={cn(styles.fillingBtn, filling === f && styles.fillingActive)}
              onClick={() => {
                setFilling(f)
                setOpened(true)
              }}
            >
              {t(`unwrap.fillings.${f}`)}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Sparkles() {
  const dots = Array.from({ length: 6 })
  return (
    <>
      {dots.map((_, i) => {
        const angle = (i / dots.length) * Math.PI * 2
        const r = 70
        const x = Math.cos(angle) * r
        const y = Math.sin(angle) * r
        return (
          <motion.span
            key={i}
            className={styles.spark}
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0.6] }}
            transition={{ duration: 1.0, delay: 0.2 + i * 0.06 }}
          />
        )
      })}
    </>
  )
}
