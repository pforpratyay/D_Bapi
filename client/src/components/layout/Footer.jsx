import { Link } from 'react-router-dom'
import { footerLinks } from '../../data/navigation'

const Footer = () => {
  return (
    <footer className="border-t border-primary/10 bg-surface-container-lowest">
      <div className="mx-auto grid max-w-container grid-cols-1 gap-10 px-page py-16 md:grid-cols-[1.2fr_1fr_1fr] md:py-12">
        <div>
          <Link className="font-display text-3xl font-bold text-primary" to="/">
            D Bapi&apos;s Biriyani
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-on-surface-variant">
            Traditional Taste, Royal Experience. Bringing the authentic flavors of Bengal to your
            table.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-8 gap-y-4 md:pt-2">
          {footerLinks.map((link) => (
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
          © 2024 D Bapi&apos;s Biriyani. All Rights Reserved. Crafted for Royalty.
        </p>
      </div>
    </footer>
  )
}

export default Footer
