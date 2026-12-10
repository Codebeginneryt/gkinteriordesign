import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { processSteps } from '@/data/content'

export default function ProcessStrip() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        y: 28,
        opacity: 0,
        stagger: 0.08,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="border-y border-line bg-cream-soft py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <p className="text-[10px] uppercase tracking-luxury text-mute sm:text-[11px]">
          Project execution process
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] text-ink md:text-5xl">
          From brief to handover
        </h2>

        <div className="mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 xl:grid-cols-7">
          {processSteps.map((step) => (
            <div key={step.step} className="process-step">
              <p className="font-display text-2xl text-gold sm:text-3xl">{step.step}</p>
              <h3 className="mt-2 text-xs font-medium uppercase tracking-wide-luxury text-ink sm:mt-3 sm:text-sm">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mute sm:mt-3">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
