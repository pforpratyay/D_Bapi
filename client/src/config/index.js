/**
 * Public config API — import from here in app code.
 */
export {
  default as siteConfig,
  resolveImage,
  withImage,
  withImages,
  fillTemplate,
} from './site.config'

export {
  languages,
  defaultLanguage,
  getLocalizedConfig,
  getLanguageMeta,
  getBrandDefaults,
  allBrandDefaults,
  deepMerge,
} from './i18n'
