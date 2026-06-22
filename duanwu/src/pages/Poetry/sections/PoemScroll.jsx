import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { Button } from '../../../components/ui/Button'
import { cn } from '../../../utils/cn'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './PoemScroll.module.css'

const FILTERS = {
  all: () => true,
  qu: (p) => p.author === '屈原' || p.author === 'Qu Yuan',
  tang: (p) => p.dynasty === '唐' || p.dynasty === 'Tang',
  song: (p) => p.dynasty === '宋' || p.dynasty === 'Song',
}

export function PoemScroll() {
  const { t } = useTranslation('poetry')
  const reduced = useReducedMotion()
  const poems = t('poems', { returnObjects: true })
  const [tab, setTab] = useState('all')
  const [hovered, setHovered] = useState(null)

  const list = Array.isArray(poems) ? poems.filter(FILTERS[tab]) : []

  return (
    <section className={styles.section}>
      <div className={styles.tabs} role="tablist">
        {['all', 'qu', 'tang', 'song'].map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            className={cn(styles.tab, tab === k && styles.tabActive)}
            onClick={() => setTab(k)}
            type="button"
          >
            {t(`tabs.${k}`)}
          </button>
        ))}
      </div>

      <div className={styles.scrollGrid}>
        {list.map((p) => (
          <Poem key={p.id} poem={p} hovered={hovered === p.id} onHover={(v) => setHovered(v ? p.id : null)} reduced={reduced} t={t} />
        ))}
      </div>
    </section>
  )
}

function Poem({ poem, hovered, onHover, reduced, t }) {
  const [showTrans, setShowTrans] = useState(false)
  return (
    <PaperPanel
      className={styles.poem}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <div className={styles.poemHeader}>
        <h3 className={styles.title}>{poem.title}</h3>
        <p className={styles.author}>{poem.author} · {poem.dynasty}</p>
      </div>

      {!showTrans ? (
        <div className={styles.vertical}>
          {poem.lines?.map((line, i) => (
            <p key={i} className={styles.verticalLine}>{line}</p>
          ))}
        </div>
      ) : (
        <p className={styles.translation}>{poem.translation}</p>
      )}

      {poem.note && (
        <p className={styles.note}><span className={styles.noteLabel}>{t('labels.showNote')}：</span>{poem.note}</p>
      )}

      <div className={styles.toggle}>
        <Button size="sm" variant={showTrans ? 'ghost' : 'primary'} onClick={() => setShowTrans(false)}>{t('labels.showOriginal')}</Button>
        <Button size="sm" variant={showTrans ? 'primary' : 'ghost'} onClick={() => setShowTrans(true)}>{t('labels.showTranslation')}</Button>
      </div>

      <motion.div
        className={styles.seal}
        initial={false}
        animate={reduced ? { opacity: 1 } : { opacity: hovered ? 1 : 0, y: hovered ? 0 : -10, rotate: hovered ? 10 : -8 }}
        transition={{ type: 'spring', stiffness: 240, damping: 14 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 60 60" width="48" height="48">
          <rect x="3" y="3" width="54" height="54" rx="6" fill="#c8102e"/>
          <text x="30" y="32" textAnchor="middle" dominantBaseline="central" fontFamily="'Ma Shan Zheng', serif" fontSize="32" fill="#faf5e6">
            {(poem.author || '').slice(0, 1) || '诗'}
          </text>
        </svg>
      </motion.div>
    </PaperPanel>
  )
}
