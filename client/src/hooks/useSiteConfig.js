import { useMemo } from 'react'
import {
  fillTemplate,
  getLocalizedConfig,
  resolveImage,
  withImage,
  withImages,
} from '../config'
import { useShowcase } from '../context/ShowcaseContext'

/**
 * Resolved, ready-to-render site content for the active language.
 * Brand name / tagline prefer live customizer overrides when set.
 */
export const useSiteConfig = () => {
  const { brandName, tagline, language } = useShowcase()

  return useMemo(() => {
    const cfg = getLocalizedConfig(language)

    const brand = {
      ...cfg.brand,
      name: brandName || cfg.brand.name,
      tagline: tagline || cfg.brand.tagline,
    }

    const email = cfg.contact.email.address || brand.email || cfg.brand.email

    const menuItems = withImages(cfg.menu.items)
    const featured = withImage(cfg.menu.featured)
    const classicItems = withImages(cfg.menu.classics.items)
    const specialItems = withImages(cfg.menu.specials)

    const outlets = cfg.outlets.locations.map((loc) => withImage(loc))

    const gallery = cfg.home.gallery.items.map((g) => ({
      id: g.id,
      alt: g.alt,
      src: resolveImage(g.imageKey),
    }))

    return {
      language,
      brand,
      navigation: cfg.navigation,
      images: cfg.images,
      resolveImage,
      ui: cfg.ui,
      showcase: cfg.showcase,

      home: {
        ...cfg.home,
        hero: {
          ...cfg.home.hero,
          image: resolveImage(cfg.home.hero.imageKey),
        },
        story: {
          ...cfg.home.story,
          image: resolveImage(cfg.home.story.imageKey),
        },
        gallery: {
          ...cfg.home.gallery,
          items: gallery,
        },
      },

      menu: {
        ...cfg.menu,
        items: menuItems,
        featured,
        classics: {
          ...cfg.menu.classics,
          items: classicItems,
        },
        specials: specialItems,
      },

      outlets: {
        ...cfg.outlets,
        hero: {
          ...cfg.outlets.hero,
          image: resolveImage(cfg.outlets.hero.imageKey),
        },
        locations: outlets,
      },

      contact: {
        ...cfg.contact,
        hero: {
          ...cfg.contact.hero,
          subtitle: fillTemplate(cfg.contact.hero.subtitle, {
            brand: brand.name,
          }),
        },
        email: {
          ...cfg.contact.email,
          address: email,
        },
        image: resolveImage(cfg.contact.imageKey),
      },
    }
  }, [brandName, tagline, language])
}

export default useSiteConfig
