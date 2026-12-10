import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import SectionHeading from '@/components/common/SectionHeading'
import Button from '@/components/ui/Button'
import { expertise, services } from '@/data/content'

export default function ServicesPreview() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-item', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.service-grid', start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-ink py-16 text-cream sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <SectionHeading
          light
          eyebrow="Services"
          title="Complete office interior solutions"
          subtitle="Working across design, technical drawings, materials and turnkey execution — led with a clear, polished sense of space."
        />

        <div className="service-grid mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-item border border-cream/15 bg-white/[0.03] p-5 sm:p-8 md:p-10"
            >
              <h3 className="font-display text-2xl text-cream-soft sm:text-3xl">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/65 sm:mt-4">
                {service.summary}
              </p>
              <ul className="mt-5 space-y-2 sm:mt-6">
                {service.items.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="text-[11px] uppercase tracking-wide-luxury text-gold-light sm:text-[12px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-4 gap-y-2 border-t border-cream/10 pt-8 sm:mt-12 sm:gap-x-6 sm:gap-y-3 sm:pt-10">
          {expertise.slice(0, 6).map((item) => (
            <span
              key={item}
              className="text-[10px] uppercase tracking-wide-luxury text-cream/55 sm:text-[11px]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-12">
          <Button to="/services" variant="outline-light">
            View all services
          </Button>
        </div>
      </div>
    </section>
  )
}
