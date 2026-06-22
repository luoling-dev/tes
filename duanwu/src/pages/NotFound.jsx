import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useRouteTitle } from '../hooks/useRouteTitle'
import styles from './NotFound.module.css'

export default function NotFound() {
  const { t } = useTranslation('common')
  useRouteTitle('errors.notFoundTitle', 'common')
  return (
    <section className={styles.section} aria-label={t('errors.notFoundTitle')}>
      <div className={styles.inkBg} aria-hidden="true">
        <svg viewBox="0 0 200 200" width="300" height="300">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#1a1a1a" strokeWidth="0.5" strokeDasharray="4 8" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="#1a1a1a" strokeWidth="0.3" />
        </svg>
      </div>
      <h1 className={styles.title}>{t('errors.notFoundTitle')}</h1>
      <p className={styles.desc}>{t('errors.notFoundDesc')}</p>
      <Link to="/" className={styles.homeLink}>
        {t('errors.goHome')}
      </Link>
    </section>
  )
}
