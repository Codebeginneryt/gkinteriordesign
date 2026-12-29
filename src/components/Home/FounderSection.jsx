import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Button from '@/components/ui/Button'
import LazyImage from '@/components/common/LazyImage'
import { SITE } from '@/lib/constants'
import { aboutCopy } from '@/data/content'
import { DESKTOP_MQ } from '@/lib/media'

export default function FounderSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const desktop = window.matchMedia(DESKTOP_MQ).matches

      gsap.from('.founder-copy > *', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: section, start: 'top 72%' },
      })
      gsap.from('.founder-image', {
        // Horizontal slide overflows mobile — use vertical only under md
        ...(desktop ? { x: 50 } : { y: 36 }),
        opacity: 0,
        duration: 1.15,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: section, start: 'top 72%' },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="overflow-x-hidden bg-cream">
      <div className="grid lg:grid-cols-2">
        <div className="founder-copy order-2 flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 md:px-14 lg:order-1 lg:px-16 lg:py-24">
          <p className="text-[10px] uppercase tracking-luxury text-mute sm:text-[11px]">
            Leadership
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,7vw,3.75rem)] font-medium leading-none text-ink sm:mt-4 md:text-5xl lg:text-6xl">
            Principal
            <br />
            Director
          </h2>
          <p className="mt-4 font-display text-xl italic text-ink-soft sm:mt-6 sm:text-2xl md:text-3xl">
            &ldquo;My designs are sincere, practical and unforced.&rdquo;
          </p>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-mute sm:mt-6 sm:text-[15px]">
            {aboutCopy.founderBio}
          </p>
          <div className="mt-6 sm:mt-8">
            <p className="font-display text-xl text-ink sm:text-2xl">{SITE.founder.name}</p>
            <p className="mt-1 text-[10px] uppercase tracking-luxury text-gold-deep sm:text-[11px]">
              {SITE.founder.role}
            </p>
          </div>
          <div className="mt-6 sm:mt-8">
            <Button to="/about" variant="solid">
              Read More
            </Button>
          </div>
        </div>

        <div className="founder-image order-1 relative min-h-[42vh] overflow-hidden bg-cream-deep sm:min-h-[55vh] lg:order-2">
          <LazyImage
            src="/images/team/govind-ram.jpg"
            alt="Govind Ram, Founder & Director of GK Interior"
            fill
            className="h-full w-full object-cover object-[center_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-cream/10" />
        </div>
      </div>
    </section>
  )
}
