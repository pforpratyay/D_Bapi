import { useSiteConfig } from '../../hooks/useSiteConfig'

const OutletPreviewCard = ({ outlet }) => {
  const { ui } = useSiteConfig()

  return (
    <article className="card-glow-hover h-full rounded-lg border border-outline-variant/50 bg-surface-container-low p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 sm:p-6">
      <h3 className="font-display text-base font-semibold text-on-surface sm:text-lg">
        {outlet.shortName}
      </h3>
      <p className="mt-2 min-h-0 text-sm leading-6 text-on-surface-variant sm:mt-3 sm:min-h-12">
        {outlet.compactAddress}
      </p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-outline-variant/30 pt-4 text-xs font-semibold sm:mt-6">
        <a
          className="inline-flex items-center gap-1.5 text-on-surface transition-colors hover:text-primary sm:gap-2"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(outlet.address || outlet.compactAddress)}`}
          target="_blank"
          rel="noreferrer"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-sm">
            directions
          </span>
          {ui.directions}
        </a>
        <a
          className="inline-flex items-center gap-1.5 text-on-surface transition-colors hover:text-primary sm:gap-2"
          href={`tel:${outlet.tel}`}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-sm">
            call
          </span>
          {ui.callNow}
        </a>
      </div>
    </article>
  )
}

export default OutletPreviewCard
