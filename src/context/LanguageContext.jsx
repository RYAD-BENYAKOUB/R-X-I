import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  RTL_LANGUAGES,
  SUPPORTED_LANGUAGES,
  translations,
} from '../data/translations'
import { LanguageContext } from './useLanguage'

const STORAGE_KEY = 'rxi_language'

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
  return 'en'
}

function getByPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj)
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)
  const isRTL = RTL_LANGUAGES.has(language)
  const dir = isRTL ? 'rtl' : 'ltr'

  useEffect(() => {
    const root = document.documentElement
    root.lang = language
    root.dir = dir
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Ignore storage write errors in restricted browser contexts.
    }
  }, [language, dir])

  const setLanguage = useCallback((nextLang) => {
    if (SUPPORTED_LANGUAGES.includes(nextLang)) {
      setLanguageState(nextLang)
    }
  }, [])

  const t = useCallback(
    (key) => {
      const current = getByPath(translations[language], key)
      if (current !== undefined) return current
      const fallback = getByPath(translations.en, key)
      return fallback !== undefined ? fallback : key
    },
    [language],
  )

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      isRTL,
      dir,
      t,
      dictionary: translations[language],
    }),
    [language, setLanguage, isRTL, dir, t],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
