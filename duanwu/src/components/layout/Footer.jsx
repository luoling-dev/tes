import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import styles from './Footer.module.css'

const LINKS = ['origin', 'customs', 'zongzi', 'regions', 'poetry', 'games', 'blessings']

export function Footer() {
  const { t } = useTranslation('common')
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.col}>
          <p className={styles.brand}>
            <span className={styles.brandTitle}>{t('site.brand')} · {t('site.brandSub')}</span>
          </p>
          <p className={styles.credit}>{t('footer.credit')}</p>
          <p className={styles.year}>{t('footer.year', { year })}</p>
        </div>

        <nav className={styles.col} aria-label={t('footer.linksTitle')}>
          <p className={styles.colTitle}>{t('footer.linksTitle')}</p>
          <ul className={styles.linkList}>
            {LINKS.map((k) => (
              <li key={k}>
                <Link className={styles.link} to={`/${k}`}>{t(`nav.${k}`)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className={styles.tag}>{t('footer.madeWith')}</p>
      </div>
    </footer>
  )
}
