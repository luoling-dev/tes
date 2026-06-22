import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import { cn } from '../../utils/cn'
import styles from './NavMenu.module.css'

const ROUTES = [
  { to: '/', key: 'home', end: true },
  { to: '/origin', key: 'origin' },
  { to: '/customs', key: 'customs' },
  { to: '/zongzi', key: 'zongzi' },
  { to: '/regions', key: 'regions' },
  { to: '/poetry', key: 'poetry' },
  { to: '/games', key: 'games' },
  { to: '/blessings', key: 'blessings' },
]

export function NavMenu() {
  const { t } = useTranslation('common')
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [open])

  return (
    <>
      <nav className={styles.desktop} aria-label={t('nav.menu')}>
        <ul className={styles.list}>
          {ROUTES.map((r) => (
            <li key={r.to}>
              <NavLink
                to={r.to}
                end={r.end}
                className={({ isActive }) => cn(styles.link, isActive && styles.linkActive)}
              >
                {t(`nav.${r.key}`)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className={styles.toggle}
        aria-label={open ? t('nav.close') : t('nav.menu')}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className={styles.mobileOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.menu')}
        >
          <ul className={styles.mobileList}>
            {ROUTES.map((r, i) => (
              <li key={r.to}>
                <NavLink
                  to={r.to}
                  end={r.end}
                  className={({ isActive }) => cn(styles.mobileLink, isActive && styles.mobileLinkActive)}
                  autoFocus={i === 0}
                >
                  {t(`nav.${r.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
