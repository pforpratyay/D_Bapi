import { Link } from 'react-router-dom'

const variants = {
  primary:
    'border border-primary bg-primary text-on-primary shadow-[0_8px_24px_color-mix(in_srgb,var(--color-primary)_30%,transparent)] hover:bg-primary-fixed',
  outline: 'border border-primary bg-transparent text-primary hover:bg-primary/10',
  ghost: 'border border-transparent bg-transparent text-primary hover:text-primary-fixed',
}

const sizes = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

const Button = ({
  children,
  className = '',
  size = 'md',
  to,
  type = 'button',
  variant = 'primary',
  ...props
}) => {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded font-label font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background active:translate-y-0',
    variants[variant],
    sizes[size],
    className,
  ].join(' ')

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  )
}

export default Button
