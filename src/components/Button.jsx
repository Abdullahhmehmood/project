import { Link } from 'react-router-dom'
import { cn } from '../utils/helpers'

const variants = {
  primary:
    'bg-primary text-white shadow-sm shadow-primary/25 hover:bg-primary-dark hover:shadow-md hover:shadow-primary/30 active:bg-primary-dark',
  secondary:
    'bg-light-blue text-primary hover:bg-primary hover:text-white',
  outline:
    'border-2 border-primary/25 bg-white text-primary hover:border-primary hover:bg-primary hover:text-white',
  ghost:
    'bg-transparent text-text hover:bg-light-blue hover:text-primary',
  danger:
    'bg-red-600 text-white hover:bg-red-700 shadow-sm shadow-red-600/20',
  soft:
    'border border-slate-200 bg-white text-text hover:border-primary/30 hover:bg-surface hover:text-primary',
  white:
    'bg-white text-primary shadow-sm hover:bg-light-blue',
  whiteOutline:
    'border-2 border-white/40 bg-transparent text-white hover:bg-white hover:text-primary',
  dark:
    'bg-navy text-white hover:bg-navy-soft',
}

const sizes = {
  sm: 'h-9 min-h-9 px-3.5 text-sm',
  md: 'h-11 min-h-11 px-5 text-sm',
  lg: 'h-12 min-h-12 px-6 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  to,
  href,
  fullWidth = false,
  onClick,
  ...props
}) {
  const classes = cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap',
    'transition-all duration-200 ease-out select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
    'active:scale-[0.98]',
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth && 'w-full',
    className
  )

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        aria-disabled={disabled || undefined}
        {...props}
      >
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        aria-disabled={disabled || undefined}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}
