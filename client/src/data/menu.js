/**
 * @deprecated Prefer `siteConfig` from `src/config/site.config.js`
 * Kept as thin re-exports for any legacy imports.
 */
import { siteConfig, withImage, withImages } from '../config'

export const menuItems = withImages(siteConfig.menu.items)
export const menuCategories = siteConfig.menu.categories
export const featuredMenuItem = withImage(siteConfig.menu.featured)
export const classicMenuItems = withImages(siteConfig.menu.classics.items)
export const specialMenuItems = withImages(siteConfig.menu.specials)
