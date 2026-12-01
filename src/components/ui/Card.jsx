const TIER_CLASSES = {
  lowest: 'bg-background',
  low: 'bg-surface-container-low',
  secondary: 'bg-secondary-surface',
  base: 'bg-surface-container',
  card: 'bg-card',
  high: 'bg-surface-container-high',
}

export function Card({
  children,
  tier = 'low',
  interactive = true,
  className = '',
  as: Component = 'div',
  ...props
}) {
  const tierClass = TIER_CLASSES[tier] || TIER_CLASSES.low
  const hoverClass = interactive
    ? 'transition-all duration-300 hover:border-accent/50 hover:shadow-card-halo'
    : ''

  return (
    <Component
      className={`rounded-xl border border-border/80 ${tierClass} ${hoverClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}
