import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          y: options.y ?? 48,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: options.duration ?? 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 85%',
            toggleActions: 'play none none none',
          },
          delay: options.delay ?? 0,
        }
      )
    }, el)

    return () => ctx.revert()
  }, [options.delay, options.duration, options.start, options.y])

  return ref
}
