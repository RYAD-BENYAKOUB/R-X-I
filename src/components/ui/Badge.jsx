const VARIANT_CLASSES = {
  default:
    'bg-surface-container/80 text-on-surface-variant border-outline-variant/40',
  accent: 'bg-surface-container/80 text-primary border-border',
  tertiary: 'bg-surface-container/80 text-tertiary border-outline-variant/40',
  solid: 'bg-primary-container text-on-primary-container border-primary-container font-semibold',
}

export function Badge({
  children,
  variant = 'default',
  pulseDot = false,
  dotColor = 'bg-accent',
  className = '',
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[11px] leading-[16px] tracking-[0.08em] uppercase ${variantClass} ${className}`.trim()}
    >
      {pulseDot && (
        <span className="relative flex h-2 w-2 shrink-0">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor}`}
          />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor}`} />
        </span>
      )}
      <span>{children}</span>
    </span>
  )
}
