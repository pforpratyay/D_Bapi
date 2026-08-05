import GlassCard from '../ui/GlassCard'

const FeatureCard = ({ description, icon, title }) => {
  return (
    <GlassCard className="flex min-h-48 flex-col items-center justify-center p-7 text-center transition-colors hover:bg-surface-variant/45">
      <span className="grid size-14 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary">
        <span aria-hidden="true" className="material-symbols-outlined">
          {icon}
        </span>
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold text-on-surface">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-on-surface-variant">{description}</p>
    </GlassCard>
  )
}

export default FeatureCard
