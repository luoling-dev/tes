import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/ThemeProvider.jsx'
import styles from './ThemeToggle.module.css'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      className={styles.btn}
      aria-label={isDark ? '切换到亮色模式' : '切换到暗色模式'}
      aria-pressed={isDark}
      title={isDark ? '切换到亮色' : '切换到暗色'}
    >
      <span className={styles.icon} aria-hidden="true">
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </span>
    </button>
  )
}
