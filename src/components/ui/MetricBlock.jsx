const ACCENT_TEXT = {
  primary: 'text-primary',
  tertiary: 'text-tertiary',
  accent: 'text-accent',
  default: 'text-on-surface',
}

export function MetricBlock({
  value,
  label,
  description,
  tone = 'primary',
  className = '',
}) {
  const toneClass = ACCENT_TEXT[tone] || ACCENT_TEXT.primary

  return (
    <div className={`flex flex-col text-start ${className}`.trim()}>
      <span
        className={`font-heading text-2xl sm:text-3xl font-semibold tracking-tight pb-2 border-b border-border/70 ${toneClass}`}
      >
        {value}
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-outline mt-2.5">
        {label}
      </span>
      {description && (
        <span className="text-[13px] leading-5 text-text-muted mt-1">
          {description}
        </span>
      )}
    </div>
  )
}
