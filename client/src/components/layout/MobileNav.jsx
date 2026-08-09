import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink } from 'react-router-dom'
import { useSiteConfig } from '../../hooks/useSiteConfig'
import { useShowcase } from '../../context/ShowcaseContext'
import BrandLogo from '../ui/BrandLogo'
import Button from '../ui/Button'

const mobileLinkClass = ({ isActive }) =>
  [
    'block w-full rounded-xl px-4 py-3 font-display text-2xl transition-colors sm:text-3xl',
    isActive
      ? 'bg-primary/10 text-primary'
      : 'text-on-surface-variant hover:bg-surface-container hover:text-primary',
  ].join(' ')

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()
  const { brand, navigation, ui } = useSiteConfig()
  const { setPanelOpen } = useShowcase()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => {
      if (e.matches) setIsOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  
  useEffect(() => {
    if (!isOpen) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  const close = () => setIsOpen(false)

  const menu = isOpen
    ? createPortal(
        <div
          className="fixed inset-0 z-[90] flex flex-col bg-background/98 backdrop-blur-xl md:hidden"
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label={ui.mobileNav}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-primary/20 bg-surface-container-lowest/90 px-4 sm:h-20 sm:px-6">
            <span className="flex max-w-[70%] items-center gap-2.5">
              <BrandLogo size={34} />
              <span className="truncate font-display text-xl font-bold text-primary sm:text-2xl">
                {brand.name}
              </span>
            </span>
            <button
              type="button"
              aria-label={ui.closeNav}
              className="grid size-11 place-items-center rounded-full text-primary transition-colors hover:bg-surface-container active:scale-95"
              onClick={close}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[28px]">
                close
              </span>
            </button>
          </div>

          <nav
            aria-label={ui.mobileNav}
            className="flex flex-1 flex-col items-stretch justify-center gap-2 overflow-y-auto px-6 py-8 sm:px-10"
          >
            {navigation.items.map((item) => (
              <NavLink
                className={mobileLinkClass}
                end={item.end}
                key={item.to}
                onClick={close}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="shrink-0 space-y-3 border-t border-primary/15 px-6 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10">
            <Button className="w-full rounded-full" size="lg" to="/contact" onClick={close}>
              {ui.contactUs}
            </Button>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-outline-variant py-3 font-label text-sm font-semibold text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
              onClick={() => {
                close()
                setPanelOpen(true)
              }}
            >
              <span className="material-symbols-outlined text-lg">palette</span>
              {ui.customizeTheme}
            </button>
          </div>
        </div>,
        document.body,
      )
    : null

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-label={isOpen ? ui.closeNav : ui.openNav}
        className="grid size-11 place-items-center rounded-full text-primary transition-colors hover:bg-surface-container active:scale-95"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span aria-hidden="true" className="material-symbols-outlined text-[28px]">
          {isOpen ? 'close' : 'menu'}
        </span>
      </button>
      {menu}
    </div>
  )
}

export default MobileNav
