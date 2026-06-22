import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { cn } from '../../utils/cn'
import { Quiz } from './Quiz/Quiz'
import { DragonBoat } from './DragonBoat/DragonBoat'
import { SachetDIY } from './SachetDIY/SachetDIY'
import styles from './Games.module.css'

const TABS = ['quiz', 'race', 'sachet']

export default function Games() {
  const { t } = useTranslation('games')
  const [tab, setTab] = useState('quiz')
  useRouteTitle('page.title', 'games')
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{t('page.subtitle')}</p>
        <h1 className={styles.title}>{t('page.title')}</h1>
        <p className={styles.lead}>{t('hub.intro')}</p>
      </header>

      <div className={styles.tabs} role="tablist">
        {TABS.map((k) => (
          <button
            key={k}
            id={`tab-${k}`}
            role="tab"
            aria-selected={tab === k}
            aria-controls={`panel-${k}`}
            className={cn(styles.tab, tab === k && styles.tabActive)}
            onClick={() => setTab(k)}
            type="button"
          >
            {t(`hub.tabs.${k}`)}
          </button>
        ))}
      </div>

      <div className={styles.panel} role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === 'quiz' && <Quiz />}
        {tab === 'race' && <DragonBoat />}
        {tab === 'sachet' && <SachetDIY />}
      </div>
    </div>
  )
}
