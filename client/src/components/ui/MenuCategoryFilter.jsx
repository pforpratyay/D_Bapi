const MenuCategoryFilter = ({ categories = [], activeId, onChange, className = '' }) => {
  return (
    <div
      className={[
        '-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 scrollbar-none sm:gap-3 md:flex-wrap md:justify-center md:overflow-visible',
        className,
      ].join(' ')}
      role="tablist"
      aria-label="Menu categories"
    >
      {categories.map((category) => {
        const id = typeof category === 'string' ? category : category.id
        const label = typeof category === 'string' ? category : category.label
        const active = activeId === id

        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(id)}
            className={[
              'shrink-0 rounded-full px-4 py-2 font-label text-[11px] font-semibold transition-all duration-300 sm:px-5 sm:text-xs',
              active
                ? 'bg-primary text-on-primary shadow-[0_8px_20px_color-mix(in_srgb,var(--color-primary)_25%,transparent)]'
                : 'border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary',
            ].join(' ')}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

export default MenuCategoryFilter
