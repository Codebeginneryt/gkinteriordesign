import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll-triggered flip + pop reveal for project cards and gallery images.
 * Works on desktop and mobile via ScrollTrigger.
 */
export function flipPopIn(elements, options = {}) {
  const {
    scope,
    start = 'top 92%',
    stagger = 0.07,
    duration = 0.95,
    y = 54,
    scale = 0.86,
    rotateX = 16,
    rotateY = 12,
    scrub = false,
  } = options

  const items = gsap.utils.toArray(elements, scope)
  if (!items.length) return

  const desktop =
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 768px)').matches

  items.forEach((el, i) => {
    const flip = i % 2 === 0 ? 1 : -1

    gsap.fromTo(
      el,
      {
        autoAlpha: 0,
        y,
        scale: desktop ? scale : Math.min(scale + 0.06, 0.96),
        // 3D rotate overflows mobile width — keep simple on small screens
        ...(desktop
          ? {
              rotateX,
              rotateY: rotateY * flip,
              transformPerspective: 1200,
              transformOrigin: '50% 85%',
            }
          : {}),
      },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        ...(desktop ? { rotateX: 0, rotateY: 0 } : {}),
        duration,
        delay: (i % 3) * stagger,
        ease: 'back.out(1.45)',
        clearProps: 'transform',
        // Don't hide until trigger fires — avoids blank pages on SPA nav
        immediateRender: false,
        scrollTrigger: scrub
          ? undefined
          : {
              trigger: el,
              start,
              toggleActions: 'play none none none',
              once: true,
              invalidateOnRefresh: true,
            },
      }
    )
  })

  // Ensure triggers evaluate after SPA navigation / Lenis scroll reset
  requestAnimationFrame(() => ScrollTrigger.refresh())
}

/** Always-play entrance (no scroll dependency) — safe for route clicks */
export function flipPopInMount(elements, options = {}) {
  const {
    scope,
    stagger = 0.06,
    duration = 0.85,
    y = 40,
    scale = 0.92,
    rotateX = 10,
    rotateY = 8,
  } = options

  const items = gsap.utils.toArray(elements, scope)
  if (!items.length) return

  items.forEach((el, i) => {
    const flip = i % 2 === 0 ? 1 : -1

    gsap.fromTo(
      el,
      {
        autoAlpha: 0,
        y,
        scale,
        rotateX,
        rotateY: rotateY * flip,
        transformPerspective: 1200,
        transformOrigin: '50% 85%',
      },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
        duration,
        delay: 0.08 + i * stagger,
        ease: 'back.out(1.35)',
        clearProps: 'transform',
      }
    )
  })
}
