const Badge = ({ children, className = '' }) => {
  return (
    <span
      className={[
        'inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-container-high/80 px-3 py-1 font-label text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-md',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}

export default Badge
