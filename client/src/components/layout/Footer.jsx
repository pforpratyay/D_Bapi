import { Link } from 'react-router-dom'
import { useSiteConfig } from '../../hooks/useSiteConfig'
import BrandLogo from '../ui/BrandLogo'

const Footer = () => {
  const { brand, navigation } = useSiteConfig()

  return (
    <footer className="border-t border-primary/10 bg-surface-container-lowest">
      <div className="mx-auto grid max-w-container grid-cols-1 gap-8 px-page py-12 sm:gap-10 sm:py-16 md:grid-cols-[1.2fr_1fr_1fr] md:py-12">
        <div>
          <Link
            className="inline-flex items-center gap-2.5 font-display text-2xl font-bold text-primary sm:gap-3 sm:text-3xl"
            to="/"
          >
            <BrandLogo size={36} />
            {brand.name}
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-on-surface-variant sm:mt-5">
            {brand.tagline}. {brand.footerBlurb}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-3 md:gap-x-8 md:gap-y-4 md:pt-2"
        >
          {navigation.footerLinks.map((link) => (
            <Link
              className="text-sm text-on-surface-variant transition-colors hover:text-primary"
              key={link.label}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-sm leading-6 text-on-surface-variant md:pt-2 md:text-right">
          © {new Date().getFullYear()} {brand.name}. {brand.copyrightNote}
        </p>
      </div>
    </footer>
  )
}

export default Footer
