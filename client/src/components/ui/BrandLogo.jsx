/**
 * Dummy restaurant logo — crown + plate mark.
 * Uses theme primary via currentColor so it adapts with every theme.
 */
const BrandLogo = ({ className = '', size = 40 }) => {
  return (
    <span
      className={[
        'inline-flex shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/35',
        className,
      ].join(' ')}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        fill="none"
        className="h-[70%] w-[70%]"
      >
        {/* Plate */}
        <circle cx="24" cy="27" r="12" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="24" cy="27" r="7.5" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
        {/* Crown */}
        <path
          d="M15 16.5 18.2 22l5.8-7 5.8 7L33 16.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 16.5h18v2.2c0 1.2-.9 2.2-2.1 2.2H17.1c-1.2 0-2.1-1-2.1-2.2v-2.2Z"
          fill="currentColor"
          opacity="0.9"
        />
        <circle cx="15" cy="15.5" r="1.6" fill="currentColor" />
        <circle cx="24" cy="13.2" r="1.8" fill="currentColor" />
        <circle cx="33" cy="15.5" r="1.6" fill="currentColor" />
        {/* Steam */}
        <path
          d="M20 31c1.4 1.6 2.8 2.3 4 2.3s2.6-.7 4-2.3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>
    </span>
  )
}

export default BrandLogo
