import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  allBrandDefaults,
  defaultLanguage,
  getBrandDefaults,
  getLanguageMeta,
  getLocalizedConfig,
  languages,
  siteConfig,
} from '../config'
import { defaultThemeId, getThemeById, themes } from '../data/themes'

const STORAGE_KEY = 'restaurant-showcase-prefs'

const defaultPrefs = {
  themeId: defaultThemeId,
  brandName: siteConfig.brand.name,
  tagline: siteConfig.brand.tagline,
  animations: true,
  language: defaultLanguage,
}

const loadPrefs = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultPrefs
    const parsed = { ...defaultPrefs, ...JSON.parse(raw) }
    if (!languages.some((l) => l.id === parsed.language)) {
      parsed.language = defaultLanguage
    }
    return parsed
  } catch {
    return defaultPrefs
  }
}

const ShowcaseContext = createContext(null)

export const ShowcaseProvider = ({ children }) => {
  const [prefs, setPrefs] = useState(loadPrefs)
  const [panelOpen, setPanelOpen] = useState(false)

  const theme = useMemo(() => getThemeById(prefs.themeId), [prefs.themeId])
  const languageMeta = useMemo(() => getLanguageMeta(prefs.language), [prefs.language])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', prefs.themeId)
    document.documentElement.setAttribute('lang', languageMeta.htmlLang)
    document.documentElement.classList.toggle('reduce-motion', !prefs.animations)
    document.documentElement.classList.toggle('lang-bn', prefs.language === 'bn')

    const localized = getLocalizedConfig(prefs.language)
    document.title = `${prefs.brandName} — ${localized.brand.titleSuffix}`

    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  }, [prefs, languageMeta])

  const setThemeId = useCallback((themeId) => {
    setPrefs((prev) => ({ ...prev, themeId }))
  }, [])

  const setBrandName = useCallback((brandName) => {
    setPrefs((prev) => ({ ...prev, brandName: brandName.slice(0, 40) }))
  }, [])

  const setTagline = useCallback((tagline) => {
    setPrefs((prev) => ({ ...prev, tagline: tagline.slice(0, 60) }))
  }, [])

  const setAnimations = useCallback((animations) => {
    setPrefs((prev) => ({ ...prev, animations }))
  }, [])

  const setLanguage = useCallback((language) => {
    setPrefs((prev) => {
      const { names, taglines } = allBrandDefaults()
      const nextDefaults = getBrandDefaults(language)
      const next = { ...prev, language }

      // If brand still matches a language default, swap to the new language default
      if (names.has(prev.brandName)) {
        next.brandName = nextDefaults.name
      }
      if (taglines.has(prev.tagline)) {
        next.tagline = nextDefaults.tagline
      }

      return next
    })
  }, [])

  const resetPrefs = useCallback(() => {
    const defaults = getBrandDefaults(defaultLanguage)
    setPrefs({
      themeId: defaultThemeId,
      brandName: defaults.name,
      tagline: defaults.tagline,
      animations: true,
      language: defaultLanguage,
    })
  }, [])

  const value = useMemo(
    () => ({
      themes,
      theme,
      themeId: prefs.themeId,
      brandName: prefs.brandName,
      tagline: prefs.tagline,
      animations: prefs.animations,
      language: prefs.language,
      languages,
      languageMeta,
      panelOpen,
      setPanelOpen,
      setThemeId,
      setBrandName,
      setTagline,
      setAnimations,
      setLanguage,
      resetPrefs,
    }),
    [
      theme,
      prefs,
      languageMeta,
      panelOpen,
      setThemeId,
      setBrandName,
      setTagline,
      setAnimations,
      setLanguage,
      resetPrefs,
    ],
  )

  return <ShowcaseContext.Provider value={value}>{children}</ShowcaseContext.Provider>
}

export const useShowcase = () => {
  const ctx = useContext(ShowcaseContext)
  if (!ctx) throw new Error('useShowcase must be used within ShowcaseProvider')
  return ctx
}
