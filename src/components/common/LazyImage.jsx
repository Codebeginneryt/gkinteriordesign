import { useState } from 'react'
import { cn } from '@/lib/utils'
import { blurUrl } from '@/lib/image'

/**
 * Progressive image with a tiny blurred placeholder while the full asset loads.
 * Use `fill` when covering a positioned parent (absolute inset-0).
 */
export default function LazyImage({
  src,
  alt = '',
  className,
  wrapperClassName,
  fill = false,
  priority = false,
  onLoad,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false)
  const placeholder = blurUrl(src)

  const handleLoad = (event) => {
    setLoaded(true)
    onLoad?.(event)
  }

  return (
    <span
      className={cn(
        'pointer-events-none overflow-hidden bg-[#e8e0d0]',
        fill ? 'absolute inset-0 block' : 'relative block h-full w-full',
        wrapperClassName
      )}
    >
      {placeholder && (
        <img
          src={placeholder}
          alt=""
          aria-hidden
          decoding="async"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          style={{ filter: 'blur(16px)' }}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={handleLoad}
        className={cn(
          'lazy-img-main absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        {...rest}
      />
    </span>
  )
}
