import siteConfig from './site.config'
import bn from './locales/bn'

export const languages = [
  { id: 'en', label: 'English', nativeLabel: 'English', htmlLang: 'en' },
  { id: 'bn', label: 'Bengali', nativeLabel: 'বাংলা', htmlLang: 'bn' },
]

export const defaultLanguage = 'en'

const localeOverlays = {
  en: null,
  bn,
}

/**
 * Deep-merge overlay into base. Arrays from overlay replace base arrays.
 */
export const deepMerge = (base, overlay) => {
  if (overlay == null) return base
  if (Array.isArray(overlay)) return overlay
  if (typeof overlay !== 'object') return overlay
  if (typeof base !== 'object' || base == null || Array.isArray(base)) return overlay

  const result = { ...base }
  for (const key of Object.keys(overlay)) {
    const oVal = overlay[key]
    const bVal = base[key]
    if (
      oVal &&
      typeof oVal === 'object' &&
      !Array.isArray(oVal) &&
      bVal &&
      typeof bVal === 'object' &&
      !Array.isArray(bVal)
    ) {
      result[key] = deepMerge(bVal, oVal)
    } else {
      result[key] = oVal
    }
  }
  return result
}

/** English UI chrome defaults (also used when locale omits ui) */
const enUi = {
  contactUs: 'Contact Us',
  customizeTheme: 'Customize theme',
  getDirections: 'Get Directions',
  directions: 'Directions',
  callNow: 'Call Now',
  scroll: 'Scroll',
  openNav: 'Open navigation',
  closeNav: 'Close navigation',
  mobileNav: 'Mobile navigation',
  closeLightbox: 'Close gallery',
  previousImage: 'Previous image',
  nextImage: 'Next image',
  openGalleryImage: 'View full screen',
  imageOf: 'of',
}

const enShowcaseUi = {
  themeStyle: 'Theme Style',
  brandPreview: 'Brand Preview',
  restaurantName: 'Restaurant name',
  taglineLabel: 'Tagline',
  motion: 'Motion',
  subtleAnimations: 'Subtle animations',
  resetDefaults: 'Reset to defaults',
  language: 'Language',
  languageEn: 'English',
  languageBn: 'বাংলা',
  customizeTheme: 'Customize theme',
  closeCustomizer: 'Close customizer',
  openCustomizer: 'Open showcase customizer',
}

/**
 * Returns full site config for the given language id.
 */
export const getLocalizedConfig = (language = defaultLanguage) => {
  const overlay = localeOverlays[language] ?? null
  const merged = deepMerge(siteConfig, overlay)

  // Ensure UI chrome strings always exist
  merged.ui = {
    ...enUi,
    ...(overlay?.ui ?? {}),
  }
  merged.showcase = {
    ...enShowcaseUi,
    ...siteConfig.showcase,
    ...(overlay?.showcase ?? {}),
  }

  return merged
}

export const getLanguageMeta = (id) =>
  languages.find((l) => l.id === id) ?? languages[0]

/** Brand defaults per language (for smart reset when switching lang) */
export const getBrandDefaults = (language) => {
  const cfg = getLocalizedConfig(language)
  return {
    name: cfg.brand.name,
    tagline: cfg.brand.tagline,
  }
}

export const allBrandDefaults = () => {
  const names = new Set()
  const taglines = new Set()
  for (const lang of languages) {
    const d = getBrandDefaults(lang.id)
    names.add(d.name)
    taglines.add(d.tagline)
  }
  return { names, taglines }
}
