/**
 * @deprecated Prefer `siteConfig` from `src/config/site.config.js`
 */
import { resolveImage, siteConfig } from '../config'

export const galleryImages = siteConfig.home.gallery.items.map((g) => ({
  id: g.id,
  alt: g.alt,
  src: resolveImage(g.imageKey),
}))
