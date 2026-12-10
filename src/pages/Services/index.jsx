import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import PageHero from '@/components/common/PageHero'
import Button from '@/components/ui/Button'
import SEO from '@/components/SEO/SEO'
import {
  services,
  expertise,
  technicalCapabilities,
  materials,
  processSteps,
} from '@/data/content'
import { pagesSEO, breadcrumbSchema, serviceSchema } from '@/lib/seo'

export default function ServicesPage() {
  const ref = useRef(null)
  const seo = pagesSEO.services

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-block', {
        y: 36,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={seo.path}
        keywords={seo.keywords}
        image="/images/rebim-2/interior-4.png"
        schemas={[
          serviceSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />
      <PageHero
        title="Our Services"
        subtitle="Design · Planning · Execution"
        image="/images/rebim-2/interior-4.png"
      />

      <section ref={ref} className="bg-cream px-4 py-12 sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.id}
                className="svc-block border border-line bg-cream-soft p-8 md:p-10"
              >
                <h2 className="font-display text-[clamp(1.75rem,5vw,2.5rem)] text-ink">{service.title}</h2>
                <p className="mt-4 text-mute">{service.summary}</p>
                <ul className="mt-8 space-y-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-ink-soft"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="svc-block mt-20">
            <p className="text-[11px] uppercase tracking-luxury text-mute">
              Our expertise
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] text-ink md:text-5xl">
              Spaces we shape
            </h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.map((item) => (
                <div
                  key={item}
                  className="border-l-2 border-gold/60 bg-cream-soft px-5 py-4 text-sm uppercase tracking-wide-luxury text-ink-soft"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-12 text-cream sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-luxury text-gold-light">
              Technical capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] md:text-5xl">
              From concept to detailed drawings
            </h2>
            <ul className="mt-10 space-y-3">
              {technicalCapabilities.map((item) => (
                <li key={item} className="border-b border-cream/10 pb-3 text-cream/75">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-luxury text-gold-light">
              Materials & finishes
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] md:text-5xl">
              Selected with intent
            </h2>
            <ul className="mt-10 space-y-3">
              {materials.map((item) => (
                <li key={item} className="border-b border-cream/10 pb-3 text-cream/75">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream-soft px-4 py-12 sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-luxury text-mute">
            Turnkey execution process
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] text-ink md:text-5xl">
            Seven clear stages
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step} className="border border-line bg-cream p-6">
                <p className="font-display text-3xl text-gold">{step.step}</p>
                <h3 className="mt-3 text-sm uppercase tracking-wide-luxury text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Button to="/contact" variant="gold">
              Discuss your project
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
