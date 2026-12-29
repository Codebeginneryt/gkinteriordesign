import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '@/components/ui/Button'
import LazyImage from '@/components/common/LazyImage'
import { aboutCopy } from '@/data/content'
import { DESKTOP_MQ } from '@/lib/media'

gsap.registerPlugin(ScrollTrigger)

export default function BrandStory() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const desktop = window.matchMedia(DESKTOP_MQ).matches

      gsap.from('.brand-image', {
        // Horizontal slide overflows mobile — use vertical only under md
        ...(desktop ? { x: -60 } : { y: 36 }),
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: section, start: 'top 70%' },
      })
      gsap.from('.brand-copy > *', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.brand-copy', start: 'top 75%' },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="overflow-x-hidden bg-cream">
      <div className="grid min-h-[80vh] lg:grid-cols-2">
        <div className="brand-image relative min-h-[42vh] overflow-hidden sm:min-h-[50vh] lg:min-h-full">
          <LazyImage
            src="/images/hero/reception.jpg"
            alt="Navraj sales gallery reception"
            fill
            className="h-full w-full object-cover"
          />
        </div>

        <div className="brand-copy relative flex flex-col justify-center bg-cream-soft px-5 py-12 sm:px-8 sm:py-16 md:px-14 lg:px-16 lg:py-24">
          <p className="text-[10px] uppercase tracking-luxury text-mute sm:text-[11px]">
            Brand Story
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] font-medium text-ink sm:mt-4 md:text-5xl">
            {aboutCopy.heading}
          </h2>
          <p className="mt-4 font-display text-xl italic leading-snug text-ink-soft sm:mt-6 sm:text-2xl md:text-3xl">
            &ldquo;Designing a workspace is shaping how a brand is experienced.&rdquo;
          </p>
          <p className="mt-4 text-[10px] uppercase tracking-luxury text-mute sm:text-[11px]">
            Know us better
          </p>
          <p className="mt-2 text-xs uppercase tracking-wide-luxury text-ink-soft sm:text-sm">
            Design · Planning · Execution
          </p>
          <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-mute sm:mt-6 sm:text-[15px]">
            {aboutCopy.body[0]}
          </p>
          <div className="mt-8">
            <Button to="/about" variant="gold">
              Read More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
