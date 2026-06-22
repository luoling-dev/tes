import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { CustomGrid } from './sections/CustomGrid'
import styles from './Customs.module.css'

export default function Customs() {
  const { t } = useTranslation('customs')
  useRouteTitle('page.title', 'customs')
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{t('page.subtitle')}</p>
        <h1 className={styles.title}>{t('page.title')}</h1>
        <p className={styles.lead}>{t('intro')}</p>
      </header>
      <CustomGrid />
    </div>
  )
}
