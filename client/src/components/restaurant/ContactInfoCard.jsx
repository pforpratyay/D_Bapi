import GlassCard from '../ui/GlassCard'

const ContactInfoCard = ({ icon, title, children }) => {
  return (
    <GlassCard className="p-8 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-4xl text-primary"
        >
          {icon}
        </span>

        <div>
          <h3 className="font-display text-2xl font-semibold text-primary">
            {title}
          </h3>

          <div className="mt-3 space-y-1 text-base leading-7 text-on-surface-variant">
            {children}
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

export default ContactInfoCard