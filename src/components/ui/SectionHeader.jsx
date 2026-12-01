export function SectionHeader({
  eyebrow,
  indexNumber,
  title,
  subtitle,
  align = 'start',
  className = '',
}) {
  const isCentered = align === 'center'
  const isSplit = align === 'split'

  if (isSplit) {
    return (
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`.trim()}
      >
        <div className="space-y-2 max-w-2xl">
          {(eyebrow || indexNumber) && (
            <div className="inline-flex items-center gap-2">
              {indexNumber && (
                <span className="font-heading text-lg font-semibold text-primary">
                  {indexNumber}
                </span>
              )}
              {eyebrow && (
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  {indexNumber ? `/ ${eyebrow}` : eyebrow}
                </span>
              )}
            </div>
          )}
          <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-medium text-on-surface tracking-tight">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-[15px] leading-relaxed text-text-muted max-w-md">
            {subtitle}
          </p>
        )}
      </div>
    )
  }

  return (
    <div
      className={`flex flex-col gap-3 ${
        isCentered ? 'items-center text-center mx-auto max-w-3xl' : 'items-start text-start max-w-3xl'
      } ${className}`.trim()}
    >
      {(eyebrow || indexNumber) && (
        <div className="inline-flex items-center gap-2">
          {indexNumber && (
            <span className="font-heading text-lg font-semibold text-primary">
              {indexNumber}
            </span>
          )}
          {eyebrow && (
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              {indexNumber ? `/ ${eyebrow}` : eyebrow}
            </span>
          )}
        </div>
      )}
      <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-medium text-on-surface tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[15px] sm:text-[17px] leading-relaxed text-text-muted max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}
