import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE } from '@/lib/constants'
import ArrowIcon from '@/components/ui/ArrowIcon'
import LazyImage from '@/components/common/LazyImage'
import { DESKTOP_MQ } from '@/lib/media'
import { blurUrl } from '@/lib/image'

gsap.registerPlugin(ScrollTrigger)

const HERO_IMAGES = [
  {
    src: '/images/hero/workspace.jpg',
    alt: 'Premium corporate workspace by GK Interior',
  },
  {
    src: '/images/bim/bim-5.jpg',
    alt: 'BIM workspace visualisation',
  },
  {
    src: '/images/hero/office.jpg',
    alt: 'Corporate office interior design',
  },
  {
    src: '/images/bim/bim-1.jpg',
    alt: 'BIM office visualisation by GK Interior',
  },
  {
    src: '/images/bim/bim-4.jpg',
    alt: 'BIM commercial interior visualisation',
  },
  {
    src: '/images/bim/bim-3.jpg',
    alt: 'BIM workspace visualisation',
  },
]

const SLIDE_MS = 5500
const FADE_MS = 1.1

export default function HeroSection() {
  const rootRef = useRef(null)
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      // fromTo (not from) so React Strict Mode can't leave copy stuck at opacity 0
      tl.fromTo(
        '.hero-brand',
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9 }
      )
        .fromTo(
          '.hero-line',
          { y: 36, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1 },
          '-=0.5'
        )
        .fromTo(
          '.hero-sub',
          { y: 22, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.85 },
          '-=0.6'
        )
        .fromTo(
          '.hero-cta',
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.75 },
          '-=0.5'
        )
        .fromTo(
          '.hero-scroll',
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.7 },
          '-=0.35'
        )

      // Scroll parallax on hero images — desktop only
      if (window.matchMedia(DESKTOP_MQ).matches) {
        gsap.to('.hero-slide .lazy-img-main', {
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    // Soft preload remaining hero images (+ tiny blur for first paint)
    HERO_IMAGES.forEach(({ src }, i) => {
      const blur = blurUrl(src)
      if (blur) {
        const blurImg = new Image()
        blurImg.src = blur
      }
      if (i === 0) return
      const img = new Image()
      img.src = src
    })
  }, [])

  useEffect(() => {
    const slides = rootRef.current?.querySelectorAll('.hero-slide')
    if (!slides?.length) return undefined

    gsap.set(slides, { autoAlpha: 0 })
    gsap.set(slides[0], { autoAlpha: 1 })
    activeRef.current = 0

    const id = window.setInterval(() => {
      const current = activeRef.current
      const next = (current + 1) % HERO_IMAGES.length
      const nextImg = slides[next].querySelector('.lazy-img-main')

      gsap.to(slides[current], {
        autoAlpha: 0,
        duration: FADE_MS,
        ease: 'power2.inOut',
      })
      gsap.fromTo(
        slides[next],
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: FADE_MS,
          ease: 'power2.inOut',
        }
      )
      if (nextImg) {
        gsap.fromTo(
          nextImg,
          { scale: 1.04 },
          { scale: 1, duration: FADE_MS, ease: 'power2.inOut' }
        )
      }

      activeRef.current = next
      setActive(next)
    }, SLIDE_MS)

    return () => {
      window.clearInterval(id)
      gsap.killTweensOf(slides)
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="hero-media pointer-events-none absolute inset-0 z-0">
        {HERO_IMAGES.map((image, index) => (
          <div
            key={image.src}
            className="hero-slide absolute inset-0"
            style={{ opacity: index === 0 ? 1 : 0 }}
            aria-hidden={index !== active}
          >
            <LazyImage
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,6,4,0.72) 0%, rgba(8,6,4,0.35) 40%, rgba(8,6,4,0.62) 70%, rgba(8,6,4,0.88) 100%)',
          }}
        />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-36 md:px-10 md:pb-24 md:pt-40">
        <p
          className="hero-brand mb-4 text-[11px] uppercase tracking-[0.22em] sm:mb-6 sm:text-[13px] sm:tracking-[0.32em]"
          style={{ color: '#d4b56a' }}
        >
          {SITE.name} · {SITE.studio}
        </p>

        <h1
          className="hero-line max-w-4xl text-[clamp(2.15rem,9vw,5.8rem)] font-medium leading-[1.02] text-balance sm:leading-[0.95]"
          style={{ color: '#faf7f0' }}
        >
          Corporate interiors,
          <br />
          planned and finished.
        </h1>

        <p
          className="hero-sub mt-4 max-w-xl text-[15px] leading-relaxed sm:mt-6 sm:text-lg md:text-xl"
          style={{ color: 'rgba(250,247,240,0.9)' }}
        >
          {SITE.tagline}. Thoughtful planning, technical drawings, and turnkey
          execution for modern workspaces.
        </p>

        <div className="hero-cta mt-7 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-90 sm:px-8 sm:text-[14px] sm:tracking-[0.16em]"
            style={{ backgroundColor: '#faf7f0', color: '#1c1712' }}
          >
            <span>View Projects</span>
            <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-90 sm:px-8 sm:text-[14px] sm:tracking-[0.16em]"
            style={{
              backgroundColor: 'rgba(250,247,240,0.12)',
              color: '#faf7f0',
              border: '1px solid rgba(250,247,240,0.9)',
            }}
          >
            <span>Let&apos;s Talk</span>
            <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>

        <div className="mt-8 flex items-center gap-4 sm:mt-10">
          <div
            className="hero-scroll flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] sm:gap-4 sm:text-[12px] sm:tracking-[0.24em]"
            style={{ color: 'rgba(250,247,240,0.7)' }}
          >
            <span
              className="inline-block h-px w-8 sm:w-12"
              style={{ backgroundColor: 'rgba(250,247,240,0.45)' }}
            />
            {SITE.motto}
          </div>

          <div className="ml-auto flex items-center gap-2" aria-hidden>
            {HERO_IMAGES.map((_, index) => (
              <span
                key={index}
                className="h-1 w-1 rounded-full transition-all duration-500 sm:h-1.5 sm:w-1.5"
                style={{
                  backgroundColor:
                    index === active
                      ? '#d4b56a'
                      : 'rgba(250,247,240,0.35)',
                  width: index === active ? 18 : undefined,
                  borderRadius: 999,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
