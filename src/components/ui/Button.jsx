import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import ArrowIcon from '@/components/ui/ArrowIcon'

const base =
  'inline-flex items-center justify-center gap-2 px-5 py-3 text-[12px] font-medium uppercase tracking-[0.12em] transition-all duration-500 sm:px-7 sm:py-3.5 sm:text-[14px] sm:tracking-[0.14em]'

const variants = {
  solid: 'hover:opacity-90',
  gold: 'hover:opacity-90',
  outline: 'bg-transparent hover:bg-[#1c1712] hover:text-[#faf7f0]',
  light: 'hover:opacity-90',
  'outline-light': 'bg-transparent hover:bg-[#faf7f0] hover:text-[#1c1712]',
  ghost: 'bg-transparent px-0 hover:opacity-70',
}

const variantStyles = {
  solid: { backgroundColor: '#1c1712', color: '#faf7f0' },
  gold: { backgroundColor: '#b8954a', color: '#faf7f0' },
  outline: { backgroundColor: 'transparent', color: '#1c1712', border: '1px solid rgba(28,23,18,0.35)' },
  light: { backgroundColor: '#faf7f0', color: '#1c1712' },
  'outline-light': {
    backgroundColor: 'transparent',
    color: '#faf7f0',
    border: '1px solid rgba(250,247,240,0.85)',
  },
  ghost: { backgroundColor: 'transparent', color: '#1c1712' },
}

export default function Button({
  as = 'button',
  to,
  href,
  variant = 'solid',
  className,
  children,
  style,
  ...props
}) {
  const classes = cn(base, variants[variant], className)
  const mergedStyle = { ...variantStyles[variant], ...style }

  const content = (
    <>
      <span>{children}</span>
      <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} style={mergedStyle} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} style={mergedStyle} {...props}>
        {content}
      </a>
    )
  }

  const Comp = as
  return (
    <Comp className={classes} style={mergedStyle} {...props}>
      {content}
    </Comp>
  )
}
