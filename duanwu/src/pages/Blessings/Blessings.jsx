import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { CardEditor } from './sections/CardEditor'
import styles from './Blessings.module.css'

export default function Blessings() {
  const { t } = useTranslation('blessings')
  useRouteTitle('page.title', 'blessings')
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{t('page.subtitle')}</p>
        <h1 className={styles.title}>{t('page.title')}</h1>
        <p className={styles.lead}>{t('intro')}</p>
      </header>
      <CardEditor />
    </div>
  )
}
