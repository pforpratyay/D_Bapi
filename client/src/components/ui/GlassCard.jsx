const GlassCard = ({ as: Component = 'div', children, className = '', ...props }) => {
  return (
    <Component
      className={[
        'rounded-xl border border-primary/20 bg-surface-container/60 shadow-[0_24px_48px_rgba(0,0,0,0.4)] backdrop-blur-2xl',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </Component>
  )
}

export default GlassCard
