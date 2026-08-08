import { NavLink } from 'react-router-dom'
import { useSiteConfig } from '../../hooks/useSiteConfig'
import BrandLogo from '../ui/BrandLogo'
import MobileNav from './MobileNav'

const navLinkClass = ({ isActive }) =>
  [
    'rounded px-2 py-1 font-label text-xs font-semibold tracking-[0.12em] transition-colors duration-300 lg:text-sm lg:tracking-[0.14em]',
    isActive
      ? 'border-b-2 border-primary text-primary'
      : 'text-on-surface/90 hover:bg-primary/10 hover:text-primary',
  ].join(' ')

const Navbar = () => {
  const { brand, navigation } = useSiteConfig()

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-primary/25 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-400">
      {/* Soft primary wash + base surface */}
      <div className="pointer-events-none absolute inset-0 bg-surface-container-lowest/95" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/[0.12] via-primary/[0.06] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative mx-auto flex h-16 w-full max-w-container items-center justify-between gap-3 px-page sm:h-20">
        <NavLink
          className="group flex min-w-0 max-w-[75%] items-center gap-2.5 sm:max-w-none sm:gap-3"
          to="/"
        >
          <BrandLogo
            className="transition-transform duration-300 group-hover:scale-105 group-hover:ring-primary/55"
            size={36}
          />
          <span className="min-w-0 truncate font-display text-xl font-bold tracking-tight text-primary transition-colors duration-300 sm:text-2xl md:text-3xl">
            {brand.name}
          </span>
        </NavLink>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 md:flex lg:gap-7"
        >
          {navigation.items.map((item) => (
            <NavLink className={navLinkClass} end={item.end} key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <MobileNav />
      </div>
    </header>
  )
}

export default Navbar
