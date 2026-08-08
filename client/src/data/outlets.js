/**
 * @deprecated Prefer `siteConfig` from `src/config/site.config.js`
 */
import { siteConfig, withImages } from '../config'

export const outlets = withImages(siteConfig.outlets.locations)
