import { useTranslation } from 'react-i18next'
import styles from './SkipLink.module.css'

export function SkipLink() {
  const { t } = useTranslation('common')
  return (
    <a className={styles.skip} href="#main" onFocus={(e) => e.target.blur()}>
      {t('site.skipToContent')}
    </a>
  )
}
