import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-text-main border border-accent shadow-glow-accent hover:bg-accent-hover hover:shadow-glow-accent-strong',
  ghost:
    'bg-transparent text-text-main border border-border hover:bg-card hover:border-accent',
  subtle:
    'bg-surface-container-low text-on-surface border border-primary/40 shadow-[0_0_20px_rgba(93,139,255,0.18)] hover:border-primary hover:bg-surface-container-high',
  link: 'bg-transparent text-on-surface border border-transparent hover:text-primary px-0',
}

const SIZE_CLASSES = {
  sm: 'min-h-[40px] px-4 py-2 text-[13px]',
  md: 'min-h-11 px-6 py-2.5 text-[14px]',
  lg: 'min-h-[48px] px-7 py-3 text-[15px]',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  external = false,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-all duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer select-none'

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const sizeClass = variant === 'link' ? 'min-h-11 py-2 text-[14px]' : SIZE_CLASSES[size] || SIZE_CLASSES.md
  const combinedClassName = `${baseClasses} ${variantClass} ${sizeClass} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={combinedClassName} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {}
    return (
      <a href={href} className={combinedClassName} {...externalProps} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={combinedClassName} {...props}>
      {children}
    </button>
  )
}
