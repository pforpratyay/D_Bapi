import Badge from '../ui/Badge'
import FoodImage from '../ui/FoodImage'
import GlassCard from '../ui/GlassCard'

const OutletCard = ({ outlet }) => {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    outlet.address,
  )}`

  return (
    <GlassCard className="group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
      <div className="relative">
        <FoodImage
          alt={outlet.name}
          className="h-64 rounded-none"
          imageClassName="group-hover:scale-105"
          src={outlet.image}
        />

        {outlet.label && (
          <Badge className="absolute right-4 top-4 border-none bg-primary text-on-primary">
            {outlet.label}
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold text-primary">
          {outlet.name}
        </h3>

        <div className="mt-5 flex items-start gap-3">
          <span className="material-symbols-outlined text-primary">
            location_on
          </span>

          <p className="leading-7 text-on-surface-variant">
            {outlet.address}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">
            schedule
          </span>

          <p className="text-on-surface-variant">
            {outlet.hours}
          </p>
        </div>

        <div className="mt-auto space-y-3 pt-8">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded border border-primary px-6 py-3 font-label font-bold text-primary transition-colors hover:bg-primary/10"
          >
            <span className="material-symbols-outlined text-sm">
              map
            </span>

            Get Directions
          </a>

          <a
            href={`tel:${outlet.tel}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded bg-surface-container-high px-6 py-3 font-label font-bold text-primary transition-colors hover:bg-surface-bright"
          >
            <span className="material-symbols-outlined text-sm">
              call
            </span>

            {outlet.phone}
          </a>
        </div>
      </div>
    </GlassCard>
  )
}

export default OutletCard