import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { QuYuanStory } from './sections/QuYuanStory'
import { Timeline } from './sections/Timeline'
import { PoetryExcerpt } from './sections/PoetryExcerpt'
import styles from './Origin.module.css'

export default function Origin() {
  const { t } = useTranslation('origin')
  useRouteTitle('page.title', 'origin')
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{t('page.subtitle')}</p>
        <h1 className={styles.title}>{t('page.title')}</h1>
      </header>
      <QuYuanStory />
      <Timeline />
      <PoetryExcerpt />
    </div>
  )
}
