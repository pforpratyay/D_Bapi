import { useEffect, useRef } from 'react'
import { useShowcase } from '../../context/ShowcaseContext'
import { useSiteConfig } from '../../hooks/useSiteConfig'

const CustomizerFAB = () => {
  const {
    themes,
    themeId,
    brandName,
    tagline,
    animations,
    language,
    languages,
    panelOpen,
    setPanelOpen,
    setThemeId,
    setBrandName,
    setTagline,
    setAnimations,
    setLanguage,
    resetPrefs,
  } = useShowcase()
  const { showcase } = useSiteConfig()

  const panelRef = useRef(null)

  useEffect(() => {
    if (!panelOpen) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') setPanelOpen(false)
    }
    const onClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        if (e.target.closest?.('[data-fab-toggle]')) return
        setPanelOpen(false)
      }
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [panelOpen, setPanelOpen])

  const safeBottom = 'max(1rem, env(safe-area-inset-bottom))'
  const safeRight = 'max(1rem, env(safe-area-inset-right))'

  return (
    <div
      className="pointer-events-none fixed z-[100] flex flex-col items-end gap-3"
      style={{ bottom: safeBottom, right: safeRight }}
    >
      <div
        ref={panelRef}
        className={[
          'pointer-events-auto w-[min(100vw-1.5rem,22rem)] origin-bottom-right overflow-hidden rounded-2xl border border-primary/25 bg-surface-container/95 shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-all duration-300',
          panelOpen
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-95 opacity-0',
        ].join(' ')}
        aria-hidden={!panelOpen}
        role="dialog"
        aria-label={showcase.panelTitle}
      >
        <div className="flex items-center justify-between border-b border-outline-variant/30 px-4 py-3 sm:px-5 sm:py-4">
          <div>
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              {showcase.panelEyebrow}
            </p>
            <h2 className="font-display text-base font-semibold text-on-surface sm:text-lg">
              {showcase.panelTitle}
            </h2>
          </div>
          <button
            type="button"
            aria-label={showcase.closeCustomizer}
            className="grid size-9 place-items-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-primary"
            onClick={() => setPanelOpen(false)}
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="max-h-[min(60vh,28rem)] space-y-5 overflow-y-auto overscroll-contain px-4 py-4 sm:max-h-[min(70vh,32rem)] sm:space-y-6 sm:px-5 sm:py-5">
          {/* Language */}
          <section>
            <h3 className="mb-3 font-label text-xs font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
              {showcase.language}
            </h3>
            <div
              className="grid grid-cols-2 gap-2 rounded-xl border border-outline-variant/40 bg-surface-container-low/60 p-1.5"
              role="group"
              aria-label={showcase.language}
            >
              {languages.map((lang) => {
                const active = language === lang.id
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setLanguage(lang.id)}
                    className={[
                      'rounded-lg px-3 py-2.5 font-label text-sm font-semibold transition-all duration-300',
                      active
                        ? 'bg-primary text-on-primary shadow-[0_4px_16px_color-mix(in_srgb,var(--color-primary)_30%,transparent)]'
                        : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
                    ].join(' ')}
                  >
                    {lang.id === 'bn' ? showcase.languageBn : showcase.languageEn}
                  </button>
                )
              })}
            </div>
          </section>

          {/* Themes */}
          <section>
            <h3 className="mb-3 font-label text-xs font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
              {showcase.themeStyle}
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {themes.map((t) => {
                const active = t.id === themeId
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={[
                      'group flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-300',
                      active
                        ? 'border-primary bg-primary/10 shadow-[0_0_0_1px_var(--color-primary)]'
                        : 'border-outline-variant/40 bg-surface-container-low/60 hover:border-primary/40 hover:bg-surface-container-high/50',
                    ].join(' ')}
                  >
                    <span
                      className="relative flex size-10 shrink-0 overflow-hidden rounded-lg border border-white/10 shadow-inner sm:size-11"
                      aria-hidden
                    >
                      <span className="absolute inset-0" style={{ background: t.preview.bg }} />
                      <span
                        className="absolute bottom-0 left-0 right-0 h-1/2"
                        style={{ background: t.preview.surface }}
                      />
                      <span
                        className="absolute left-1.5 top-1.5 size-3 rounded-full"
                        style={{ background: t.preview.primary }}
                      />
                      <span
                        className="absolute right-1.5 top-1.5 size-2 rounded-full"
                        style={{ background: t.preview.accent }}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="font-label text-sm font-semibold text-on-surface">
                          {t.name}
                        </span>
                        {active ? (
                          <span className="material-symbols-outlined text-sm text-primary">
                            check_circle
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-on-surface-variant">
                        {t.description}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Brand */}
          <section>
            <h3 className="mb-3 font-label text-xs font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
              {showcase.brandPreview}
            </h3>
            <label className="mb-3 block">
              <span className="mb-1.5 block text-xs text-on-surface-variant">
                {showcase.restaurantName}
              </span>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface-container-high px-3 py-2.5 text-sm text-on-surface outline-none transition-colors focus:border-primary"
                placeholder={showcase.restaurantName}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs text-on-surface-variant">
                {showcase.taglineLabel}
              </span>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface-container-high px-3 py-2.5 text-sm text-on-surface outline-none transition-colors focus:border-primary"
                placeholder={showcase.taglineLabel}
              />
            </label>
          </section>

          {/* Motion */}
          <section>
            <h3 className="mb-3 font-label text-xs font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
              {showcase.motion}
            </h3>
            <button
              type="button"
              onClick={() => setAnimations(!animations)}
              className="flex w-full items-center justify-between rounded-xl border border-outline-variant/40 bg-surface-container-low/60 px-3 py-3 transition-colors hover:border-primary/40"
            >
              <span className="text-sm text-on-surface">{showcase.subtleAnimations}</span>
              <span
                className={[
                  'relative h-6 w-11 rounded-full transition-colors',
                  animations ? 'bg-primary' : 'bg-outline-variant',
                ].join(' ')}
              >
                <span
                  className={[
                    'absolute top-0.5 size-5 rounded-full bg-on-primary shadow transition-transform',
                    animations ? 'left-5' : 'left-0.5',
                  ].join(' ')}
                  style={animations ? undefined : { background: '#e5e2e1' }}
                />
              </span>
            </button>
          </section>

          <button
            type="button"
            onClick={resetPrefs}
            className="w-full rounded-lg border border-outline-variant/50 py-2.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
          >
            {showcase.resetDefaults}
          </button>
        </div>

        <div className="border-t border-outline-variant/30 bg-surface-container-lowest/50 px-4 py-3 sm:px-5">
          <p className="text-center text-[11px] leading-relaxed text-on-surface-variant">
            {showcase.footerNote}
          </p>
        </div>
      </div>

      <button
        type="button"
        data-fab-toggle
        aria-expanded={panelOpen}
        aria-label={panelOpen ? showcase.closeCustomizer : showcase.openCustomizer}
        onClick={() => setPanelOpen(!panelOpen)}
        className={[
          'pointer-events-auto group relative grid size-12 place-items-center rounded-full border border-primary/40 bg-primary text-on-primary shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background sm:size-14 md:size-16',
          panelOpen ? 'rotate-0' : 'fab-pulse',
        ].join(' ')}
      >
        <span
          className={[
            'material-symbols-outlined text-xl transition-transform duration-300 sm:text-2xl md:text-3xl',
            panelOpen ? 'rotate-90' : 'group-hover:rotate-12',
          ].join(' ')}
        >
          {panelOpen ? 'close' : 'palette'}
        </span>
        {!panelOpen ? (
          <span className="absolute -left-2 top-1/2 hidden -translate-x-full -translate-y-1/2 whitespace-nowrap rounded-lg border border-primary/20 bg-surface-container px-3 py-1.5 font-label text-xs font-semibold text-on-surface opacity-0 shadow-xl transition-opacity group-hover:opacity-100 lg:block">
            {showcase.customizeTheme}
          </span>
        ) : null}
      </button>
    </div>
  )
}

export default CustomizerFAB
