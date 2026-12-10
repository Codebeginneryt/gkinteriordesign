import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    const ring = ringRef.current
    if (!ring || window.matchMedia('(pointer: coarse)').matches) return

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (e) => {
      xTo(e.clientX - 18)
      yTo(e.clientY - 18)
    }

    const onEnter = () => gsap.to(ring, { scale: 1.55, duration: 0.3, ease: 'power2.out' })
    const onLeave = () => gsap.to(ring, { scale: 1, duration: 0.3, ease: 'power2.out' })

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <div
      ref={ringRef}
      className="hide-mobile-cursor pointer-events-none fixed left-0 top-0 z-[100] hidden h-9 w-9 rounded-full border border-ink/40 mix-blend-difference md:block"
      aria-hidden
    />
  )
}
