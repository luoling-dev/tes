import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { RegionList } from './sections/RegionList'
import styles from './Regions.module.css'

export default function Regions() {
  const { t } = useTranslation('regions')
  useRouteTitle('page.title', 'regions')
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{t('page.subtitle')}</p>
        <h1 className={styles.title}>{t('page.title')}</h1>
        <p className={styles.lead}>{t('intro')}</p>
      </header>
      <RegionList />
    </div>
  )
}
