const SectionHeader = ({ align = 'center', eyebrow, subtitle, title }) => {
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className="mb-3 font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-primary sm:mb-4 sm:text-xs sm:tracking-[0.22em]">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-display text-3xl font-bold leading-tight text-on-surface sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h1>
      {subtitle ? (
        <p
          className={[
            'mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant sm:mt-5 sm:text-base md:text-lg',
            isCenter ? 'mx-auto' : '',
          ].join(' ')}
        >
          {subtitle}
        </p>
      ) : null}
      <div className={['mt-5 h-px w-16 bg-primary sm:mt-7 sm:w-20', isCenter ? 'mx-auto' : ''].join(' ')} />
    </div>
  )
}

export default SectionHeader
