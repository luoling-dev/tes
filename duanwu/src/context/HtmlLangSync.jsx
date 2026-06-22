import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const LANG_MAP = { zh: 'zh-CN', en: 'en' }

export function HtmlLangSync() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const lang = (i18n.resolvedLanguage || i18n.language || 'zh').split('-')[0]
    document.documentElement.lang = LANG_MAP[lang] || 'zh-CN'
  }, [i18n.resolvedLanguage, i18n.language])

  return null
}
