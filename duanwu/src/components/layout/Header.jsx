import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { NavMenu } from './NavMenu'
import { LanguageToggle } from './LanguageToggle'
import { MusicToggle } from './MusicToggle'
import { SealMark } from '../../assets/svg/SealMark'
import styles from './Header.module.css'

export function Header() {
  const { t } = useTranslation('common')
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label={t('site.title')}>
          <SealMark size={42} text="端" />
          <span className={styles.brandText}>
            <span className={styles.brandMain}>{t('site.brand')}</span>
            <span className={styles.brandSub}>{t('site.brandSub')}</span>
          </span>
        </Link>

        <div className={styles.right}>
          <NavMenu />
          <MusicToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  )
}
