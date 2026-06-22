import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import zhCommon from './locales/zh/common.json'
import zhHome from './locales/zh/home.json'
import zhOrigin from './locales/zh/origin.json'
import zhCustoms from './locales/zh/customs.json'
import zhZongzi from './locales/zh/zongzi.json'
import zhPoetry from './locales/zh/poetry.json'
import zhGames from './locales/zh/games.json'
import zhBlessings from './locales/zh/blessings.json'
import zhRegions from './locales/zh/regions.json'

import enCommon from './locales/en/common.json'
import enHome from './locales/en/home.json'
import enOrigin from './locales/en/origin.json'
import enCustoms from './locales/en/customs.json'
import enZongzi from './locales/en/zongzi.json'
import enPoetry from './locales/en/poetry.json'
import enGames from './locales/en/games.json'
import enBlessings from './locales/en/blessings.json'
import enRegions from './locales/en/regions.json'

export const NAMESPACES = [
  'common',
  'home',
  'origin',
  'customs',
  'zongzi',
  'poetry',
  'games',
  'blessings',
  'regions',
]

const resources = {
  zh: {
    common: zhCommon,
    home: zhHome,
    origin: zhOrigin,
    customs: zhCustoms,
    zongzi: zhZongzi,
    poetry: zhPoetry,
    games: zhGames,
    blessings: zhBlessings,
    regions: zhRegions,
  },
  en: {
    common: enCommon,
    home: enHome,
    origin: enOrigin,
    customs: enCustoms,
    zongzi: enZongzi,
    poetry: enPoetry,
    games: enGames,
    blessings: enBlessings,
    regions: enRegions,
  },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'zh',
    supportedLngs: ['zh', 'en'],
    defaultNS: 'common',
    ns: NAMESPACES,
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'duanwu.lang',
    },
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  })

export default i18n
