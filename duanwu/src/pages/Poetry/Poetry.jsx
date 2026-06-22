import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { PoemScroll } from './sections/PoemScroll'
import styles from './Poetry.module.css'

export default function Poetry() {
  const { t } = useTranslation('poetry')
  useRouteTitle('page.title', 'poetry')
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{t('page.subtitle')}</p>
        <h1 className={styles.title}>{t('page.title')}</h1>
        <p className={styles.lead}>{t('intro')}</p>
      </header>
      <PoemScroll />
    </div>
  )
}
