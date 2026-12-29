import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Button from '@/components/ui/Button'
import LazyImage from '@/components/common/LazyImage'

export default function CtaBanner() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-inner > *',
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.12,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <LazyImage
          src="/images/hero/office.jpg"
          alt=""
          fill
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 z-[1] bg-ink/75" />
      </div>
      <div className="cta-inner relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-28 md:py-36">
        <p className="text-[10px] uppercase tracking-luxury text-gold-light sm:text-[11px]">
          Why GK Interior
        </p>
        <h2 className="mt-4 font-display text-[clamp(1.85rem,6vw,3.75rem)] leading-tight text-cream-soft text-balance sm:mt-5 md:text-5xl lg:text-6xl">
          Your workspace, our responsibility.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] text-cream/70 sm:mt-5 sm:text-base">
          Design and execution under one roof — functional planning, technical
          expertise, and finishing detail that holds up in real offices.
        </p>
        <div className="mt-8 w-full sm:mt-10 sm:w-auto">
          <Button to="/contact" variant="gold" className="w-full sm:w-auto">
            Let&apos;s connect
          </Button>
        </div>
      </div>
    </section>
  )
}
