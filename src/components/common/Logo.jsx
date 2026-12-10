import { cn } from '@/lib/utils'

export default function Logo({
  className,
  markClassName,
  wordmarkClassName,
  showWordmark = false,
  light = false,
  compact = false,
}) {
  return (
    <span className={cn('inline-flex flex-col items-center leading-none', className)}>
      <img
        src={compact ? '/images/brand/logo-mark.svg' : '/images/brand/logo.svg'}
        alt="GK Interior"
        className={cn(
          compact ? 'h-7 w-auto object-contain' : 'h-10 w-auto object-contain',
          markClassName
        )}
      />
      {showWordmark && (
        <span
          className={cn(
            'mt-0.5 whitespace-nowrap uppercase tracking-[0.2em]',
            compact ? 'text-[7px] sm:text-[8px]' : 'text-[9px] sm:text-[10px]',
            wordmarkClassName
          )}
          style={{ color: light ? '#faf7f0' : '#1c1712' }}
        >
          GK Interior
        </span>
      )}
    </span>
  )
}
