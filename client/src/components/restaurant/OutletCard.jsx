import { useSiteConfig } from '../../hooks/useSiteConfig'
import Badge from '../ui/Badge'
import FoodImage from '../ui/FoodImage'
import GlassCard from '../ui/GlassCard'

const OutletCard = ({ outlet }) => {
  const { ui } = useSiteConfig()
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    outlet.address,
  )}`

  return (
    <GlassCard className="card-glow-hover group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
      <div className="relative">
        <FoodImage
          alt={outlet.name}
          className="h-48 rounded-none sm:h-56 md:h-64"
          imageClassName="group-hover:scale-105"
          src={outlet.image}
        />

        {outlet.label ? (
          <Badge className="absolute right-3 top-3 border-none bg-primary text-on-primary sm:right-4 sm:top-4">
            {outlet.label}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="font-display text-xl font-semibold text-primary sm:text-2xl">{outlet.name}</h3>

        <div className="mt-4 flex items-start gap-3 sm:mt-5">
          <span className="material-symbols-outlined shrink-0 text-primary">location_on</span>
          <p className="text-sm leading-7 text-on-surface-variant sm:text-base">{outlet.address}</p>
        </div>

        <div className="mt-3 flex items-center gap-3 sm:mt-5">
          <span className="material-symbols-outlined shrink-0 text-primary">schedule</span>
          <p className="text-sm text-on-surface-variant sm:text-base">{outlet.hours}</p>
        </div>

        <div className="mt-auto space-y-2.5 pt-6 sm:space-y-3 sm:pt-8">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded border border-primary px-4 py-3 font-label text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/10 sm:px-6"
          >
            <span className="material-symbols-outlined text-sm">map</span>
            {ui.getDirections}
          </a>

          <a
            href={`tel:${outlet.tel}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded bg-surface-container-high px-4 py-3 font-label text-sm font-bold text-primary transition-colors hover:bg-surface-bright sm:px-6"
          >
            <span className="material-symbols-outlined text-sm">call</span>
            <span className="truncate">{outlet.phone}</span>
          </a>
        </div>
      </div>
    </GlassCard>
  )
}

export default OutletCard
