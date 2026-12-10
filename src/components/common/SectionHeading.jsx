import { cn } from '@/lib/utils'
import { useReveal } from '@/hooks/useReveal'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
  light = false,
}) {
  const ref = useReveal()

  return (
    <div
      ref={ref}
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-3 text-[10px] uppercase tracking-luxury sm:mb-4 sm:text-[11px]',
            light ? 'text-cream/70' : 'text-mute'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-[clamp(1.85rem,5.5vw,3.75rem)] font-medium leading-[1.12] md:text-5xl lg:text-6xl',
          light ? 'text-cream-soft' : 'text-ink'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-[15px] leading-relaxed sm:mt-5 sm:text-base md:text-lg',
            light ? 'text-cream/75' : 'text-mute'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
