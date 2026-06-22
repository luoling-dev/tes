import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../../hooks/useRouteTitle'
import { ZongziMap } from './sections/ZongziMap'
import { UnwrapZongzi } from './sections/UnwrapZongzi'
import { Recipe } from './sections/Recipe'
import styles from './Zongzi.module.css'

export default function Zongzi() {
  const { t } = useTranslation('zongzi')
  useRouteTitle('page.title', 'zongzi')
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{t('page.subtitle')}</p>
        <h1 className={styles.title}>{t('page.title')}</h1>
        <p className={styles.lead}>{t('intro')}</p>
      </header>
      <ZongziMap />
      <UnwrapZongzi />
      <Recipe />
    </div>
  )
}
