import GlassCard from '../ui/GlassCard'

const FeatureCard = ({ description, icon, title }) => {
  return (
    <GlassCard className="card-glow-hover flex min-h-40 flex-col items-center justify-center p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-surface-variant/45 sm:min-h-48 sm:p-7">
      <span className="grid size-12 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary sm:size-14">
        <span aria-hidden="true" className="material-symbols-outlined">
          {icon}
        </span>
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-on-surface sm:mt-5 sm:text-xl">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-on-surface-variant sm:mt-3">{description}</p>
    </GlassCard>
  )
}

export default FeatureCard
