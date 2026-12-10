import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE } from '@/lib/constants'
import ArrowIcon from '@/components/ui/ArrowIcon'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-brand', { y: 20, opacity: 0, duration: 0.9 })
        .from('.hero-line', { y: 36, opacity: 0, duration: 1 }, '-=0.5')
        .from('.hero-sub', { y: 22, opacity: 0, duration: 0.85 }, '-=0.6')
        .from('.hero-cta', { y: 18, opacity: 0, duration: 0.75 }, '-=0.5')
        .from('.hero-scroll', { opacity: 0, duration: 0.7 }, '-=0.35')

      gsap.to('.hero-media img', {
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="hero-media absolute inset-0">
        <img
          src="/images/hero/workspace.png"
          alt="Premium corporate interior by GK Interior"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,6,4,0.72) 0%, rgba(8,6,4,0.35) 40%, rgba(8,6,4,0.62) 70%, rgba(8,6,4,0.88) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-36 md:px-10 md:pb-24 md:pt-40">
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

        <div
          className="hero-scroll mt-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] sm:mt-14 sm:gap-4 sm:text-[12px] sm:tracking-[0.24em]"
          style={{ color: 'rgba(250,247,240,0.7)' }}
        >
          <span
            className="inline-block h-px w-8 sm:w-12"
            style={{ backgroundColor: 'rgba(250,247,240,0.45)' }}
          />
          {SITE.motto}
        </div>
      </div>
    </section>
  )
}
