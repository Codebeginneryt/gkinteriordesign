import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import PageHero from '@/components/common/PageHero'
import LazyImage from '@/components/common/LazyImage'
import Button from '@/components/ui/Button'
import SEO from '@/components/SEO/SEO'
import { aboutCopy, whyUs, qualityFocus } from '@/data/content'
import { SITE } from '@/lib/constants'
import { pagesSEO, breadcrumbSchema } from '@/lib/seo'

export default function AboutPage() {
  const contentRef = useRef(null)
  const seo = pagesSEO.about

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-block', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: contentRef.current, start: 'top 80%' },
      })
    }, contentRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={seo.path}
        keywords={seo.keywords}
        image="/images/rebim-2/interior-6.jpg"
        schemas={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />
      <PageHero
        title="About Us"
        subtitle="Corporate interior design & turnkey fit-out solutions"
        image="/images/rebim-2/interior-6.jpg"
      />

      <section ref={contentRef} className="bg-cream px-4 py-12 sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="about-block space-y-6">
            <p className="text-[11px] uppercase tracking-luxury text-mute">
              Who we are
            </p>
            <h2 className="font-display text-[clamp(1.85rem,5vw,3rem)] text-ink md:text-5xl">
              {aboutCopy.heading}
            </h2>
            {aboutCopy.body.map((para) => (
              <p key={para.slice(0, 24)} className="text-[15px] leading-relaxed text-mute">
                {para}
              </p>
            ))}
          </div>

          <div className="space-y-6">
            <div className="about-block border border-line bg-cream-soft p-8">
              <p className="text-[11px] uppercase tracking-luxury text-gold-deep">
                Our Vision
              </p>
              <p className="mt-4 font-display text-2xl leading-snug text-ink">
                {aboutCopy.vision}
              </p>
            </div>
            <div className="about-block border border-line bg-cream-soft p-8">
              <p className="text-[11px] uppercase tracking-luxury text-gold-deep">
                Our Mission
              </p>
              <p className="mt-4 font-display text-2xl leading-snug text-ink">
                {aboutCopy.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[50vh] overflow-hidden bg-cream-deep">
          <LazyImage
            src="/images/team/govind-ram.jpg"
            alt="Govind Ram, Founder & Director of GK Interior"
            fill
            className="h-full w-full object-cover object-[center_20%]"
          />
        </div>
        <div className="flex flex-col justify-center bg-cream-soft px-5 py-12 sm:px-8 sm:py-16 md:px-14 lg:px-16">
          <p className="text-[11px] uppercase tracking-luxury text-mute">
            Founder & Director
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,6vw,3rem)] text-ink">{SITE.founder.name}</h2>
          <p className="mt-6 text-[15px] leading-relaxed text-mute">
            {aboutCopy.founderBio}
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="gold">
              Start a conversation
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-12 text-cream sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-luxury text-gold-light">
            Why GK Interior
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.85rem,5vw,3rem)] md:text-5xl">
            Your workspace, our responsibility.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item) => (
              <div
                key={item}
                className="border border-cream/15 px-4 py-4 text-xs uppercase tracking-wide-luxury text-cream/85 sm:px-6 sm:py-5 sm:text-sm"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-cream/10 pt-12">
            <p className="text-[11px] uppercase tracking-luxury text-gold-light">
              Project management & quality
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {qualityFocus.map((item) => (
                <p key={item} className="text-sm text-cream/70">
                  — {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
