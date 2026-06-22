import { useTranslation } from 'react-i18next'
import { cn } from '../../utils/cn'
import styles from './LanguageToggle.module.css'

export function LanguageToggle() {
  const { t, i18n } = useTranslation('common')
  const current = (i18n.resolvedLanguage || i18n.language || 'zh').split('-')[0]

  const set = (lang) => {
    if (lang === current) return
    i18n.changeLanguage(lang)
  }

  const otherLang = current === 'zh' ? 'en' : 'zh'

  return (
    <div className={styles.wrap} role="group" aria-label={t('lang.label')}>
      <button
        type="button"
        className={cn(styles.opt, current === 'zh' && styles.active)}
        aria-pressed={current === 'zh'}
        aria-label={t('lang.switchTo', { lang: t('lang.zh') })}
        onClick={() => set('zh')}
      >
        中
      </button>
      <span className={styles.sep} aria-hidden="true">·</span>
      <button
        type="button"
        className={cn(styles.opt, current === 'en' && styles.active)}
        aria-pressed={current === 'en'}
        aria-label={t('lang.switchTo', { lang: t('lang.en') })}
        onClick={() => set('en')}
      >
        EN
      </button>
      <span className="sr-only">{t('lang.switchTo', { lang: otherLang === 'zh' ? '中' : 'EN' })}</span>
    </div>
  )
}
