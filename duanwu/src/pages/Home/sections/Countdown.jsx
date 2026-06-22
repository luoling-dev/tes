import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { breakdownUntilDuanwu, isDuanwuToday } from '../../../utils/duanwuDates'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './Countdown.module.css'

function readState() {
  if (isDuanwuToday()) return { today: true }
  const bd = breakdownUntilDuanwu()
  if (!bd) return { exhausted: true }
  return { today: false, ...bd }
}

export function Countdown() {
  const { t } = useTranslation('home')
  const reduced = useReducedMotion()
  const [state, setState] = useState(readState)

  useEffect(() => {
    const id = setInterval(() => setState(readState()), 60_000)
    return () => clearInterval(id)
  }, [])

  if (state.exhausted) return null

  return (
    <motion.div
      className={styles.chip}
      data-today={state.today || undefined}
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.78 }}
      role="status"
      aria-live="polite"
    >
      {state.today ? (
        <span className={styles.today}>
          <span className={styles.dot} aria-hidden="true" />
          {t('countdown.today')}
        </span>
      ) : (
        <>
          <span className={styles.label}>{t('countdown.label')}</span>
          <span className={styles.values}>
            <Value n={state.days} unit={t('countdown.units.days')} />
            <Value n={state.hours} unit={t('countdown.units.hours')} />
            {state.days < 1 && (
              <Value n={state.minutes} unit={t('countdown.units.minutes')} />
            )}
          </span>
        </>
      )}
    </motion.div>
  )
}

function Value({ n, unit }) {
  return (
    <span className={styles.value}>
      <span className={styles.num}>{n}</span>
      <span className={styles.unit}>{unit}</span>
    </span>
  )
}
