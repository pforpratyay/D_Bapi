import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/navigation'
import Button from '../ui/Button'
import MobileNav from './MobileNav'

const navLinkClass = ({ isActive }) =>
  [
    'rounded px-2 py-1 font-label text-sm font-semibold tracking-[0.14em] transition-colors',
    isActive
      ? 'border-b-2 border-primary text-primary'
      : 'text-on-surface hover:bg-primary-container/15 hover:text-primary',
  ].join(' ')

const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/20 bg-background/75 shadow-2xl backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-container items-center justify-between px-page">
        <NavLink
          className="font-display text-2xl font-bold tracking-tight text-primary md:text-3xl"
          to="/"
        >
          D Bapi Biriyani
        </NavLink>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink className={navLinkClass} end={item.end} key={item.label} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* <div className="hidden md:block">
          <Button to="/contact">Book a Table</Button>
        </div> */}

        <MobileNav />
      </div>
    </header>
  )
}

export default Navbar
