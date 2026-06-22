import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export function useRouteTitle(pageTitleKey, ns) {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const brand = t('site.title', { ns: 'common' })
    if (!pageTitleKey) {
      document.title = brand
      return
    }
    const pageTitle = t(pageTitleKey, { ns })
    document.title = `${pageTitle} · ${brand}`
  }, [t, i18n.resolvedLanguage, pageTitleKey, ns])
}
