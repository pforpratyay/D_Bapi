const OutletPreviewCard = ({ outlet }) => {
  return (
    <article className="rounded-lg border border-outline-variant/50 bg-surface-container-low p-6 transition-colors hover:border-primary/50">
      <h3 className="font-display text-lg font-semibold text-on-surface">{outlet.shortName}</h3>
      <p className="mt-3 min-h-12 text-sm leading-6 text-on-surface-variant">{outlet.compactAddress}</p>
      <div className="mt-6 flex items-center justify-between border-t border-outline-variant/30 pt-4 text-xs font-semibold">
        <a className="inline-flex items-center gap-2 text-on-surface transition-colors hover:text-primary" href="/">
          <span aria-hidden="true" className="material-symbols-outlined text-sm">
            directions
          </span>
          Directions
        </a>
        <a
          className="inline-flex items-center gap-2 text-on-surface transition-colors hover:text-primary"
          href={`tel:${outlet.tel}`}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-sm">
            call
          </span>
          Call Now
        </a>
      </div>
    </article>
  )
}

export default OutletPreviewCard
