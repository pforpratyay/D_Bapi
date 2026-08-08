import GlassCard from '../ui/GlassCard'

const ContactInfoCard = ({ icon, title, children }) => {
  return (
    <GlassCard className="p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
      <div className="flex items-start gap-3 sm:gap-4">
        <span
          aria-hidden="true"
          className="material-symbols-outlined shrink-0 text-3xl text-primary sm:text-4xl"
        >
          {icon}
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-semibold text-primary sm:text-2xl">{title}</h3>

          <div className="mt-2 space-y-1 text-sm leading-7 text-on-surface-variant sm:mt-3 sm:text-base">
            {children}
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

export default ContactInfoCard
