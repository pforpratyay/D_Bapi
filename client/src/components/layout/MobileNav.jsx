import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/navigation'
import Button from '../ui/Button'

const mobileLinkClass = ({ isActive }) =>
  [
    'font-display text-3xl transition-colors',
    isActive ? 'border-b-2 border-primary text-primary' : 'text-on-surface-variant hover:text-primary',
  ].join(' ')

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label="Open navigation"
        className="grid size-11 place-items-center rounded-full text-primary transition-colors hover:bg-surface-container"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <span aria-hidden="true" className="material-symbols-outlined">
          menu
        </span>
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-background/95 px-page text-center backdrop-blur-xl"
          id="mobile-navigation"
        >
          <button
            aria-label="Close navigation"
            className="absolute right-6 top-6 grid size-11 place-items-center rounded-full text-primary transition-colors hover:bg-surface-container"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              close
            </span>
          </button>

          <nav aria-label="Mobile navigation" className="flex flex-col items-center gap-7">
            {navItems.map((item) => (
              <NavLink
                className={mobileLinkClass}
                end={item.end}
                key={item.label}
                onClick={() => setIsOpen(false)}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* <Button onClick={() => setIsOpen(false)} to="/contact" variant="primary">
            Book a Table
          </Button> */}
        </div>
      ) : null}
    </div>
  )
}

export default MobileNav
