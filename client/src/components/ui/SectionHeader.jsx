const SectionHeader = ({ align = 'center', eyebrow, subtitle, title }) => {
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className="mb-4 font-label text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-display text-4xl font-bold leading-tight text-on-surface md:text-6xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-on-surface-variant md:text-lg">
          {subtitle}
        </p>
      ) : null}
      <div className={['mt-7 h-px w-20 bg-primary', isCenter ? 'mx-auto' : ''].join(' ')} />
    </div>
  )
}

export default SectionHeader
