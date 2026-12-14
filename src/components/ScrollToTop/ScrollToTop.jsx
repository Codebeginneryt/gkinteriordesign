import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLenisInstance } from '@/providers/LenisProvider'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollToTop() {
  const { pathname, search } = useLocation()
  const lenis = useLenisInstance()
  const lenisRef = useRef(lenis)
  lenisRef.current = lenis

  // Only run on real route changes — not when Lenis instance first becomes ready
  useLayoutEffect(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill())
    if (typeof ScrollTrigger.clearScrollMemory === 'function') {
      ScrollTrigger.clearScrollMemory()
    }

    document.body.style.removeProperty('overflow')
    document.body.style.removeProperty('height')
    document.body.style.removeProperty('width')
    document.body.style.removeProperty('padding-right')
    document.documentElement.style.removeProperty('overflow')
    document.documentElement.style.removeProperty('height')

    const instance = lenisRef.current
    if (instance) {
      instance.stop()
      instance.scrollTo(0, { immediate: true, force: true })
      instance.start()
      instance.resize()
    }

    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0

    const id = requestAnimationFrame(() => {
      const current = lenisRef.current
      if (current) {
        current.scrollTo(0, { immediate: true, force: true })
        current.resize()
      }
      window.scrollTo(0, 0)
      ScrollTrigger.refresh(true)
    })

    return () => cancelAnimationFrame(id)
    // Intentionally exclude lenis — only reset on navigation
  }, [pathname, search])

  return null
}
