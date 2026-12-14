import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { processSteps } from '@/data/content'

gsap.registerPlugin(ScrollTrigger)

export default function ProcessStrip() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    const ctx = gsap.context(() => {
      const getTravel = () =>
        Math.max(track.scrollWidth - section.clientWidth + 32, 0)

      gsap.from('.process-heading > *', {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%' },
      })

      gsap.to(track, {
        x: () => -getTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          end: () => `+=${Math.max(getTravel() * 0.85, window.innerHeight * 0.6)}`,
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
      })

      gsap.utils.toArray('.process-step').forEach((step, i) => {
        gsap.fromTo(
          step,
          { y: 28, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              end: 'bottom 40%',
              scrub: true,
            },
            delay: i * 0.02,
          }
        )
      })
    }, section)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-y border-line bg-cream-soft py-14 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="process-heading">
          <p className="text-[10px] uppercase tracking-luxury text-mute sm:text-[11px]">
            Project execution process
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] text-ink md:text-5xl">
            From brief to handover
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-mute sm:text-base">
            Scroll to move through each stage of the delivery journey.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mt-12">
        <div
          ref={trackRef}
          className="flex w-max gap-4 px-4 sm:gap-5 sm:px-6 md:gap-6 md:px-10"
          style={{ willChange: 'transform' }}
        >
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="process-step w-[78vw] shrink-0 border border-line bg-cream px-5 py-6 sm:w-[42vw] sm:px-6 sm:py-8 md:w-[28vw] lg:w-[22vw]"
            >
              <p className="font-display text-2xl text-gold sm:text-3xl">
                {step.step}
              </p>
              <h3 className="mt-3 text-xs font-medium uppercase tracking-wide-luxury text-ink sm:text-sm">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
