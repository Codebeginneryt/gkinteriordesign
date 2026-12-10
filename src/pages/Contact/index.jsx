import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '@/components/common/PageHero'
import SEO from '@/components/SEO/SEO'
import ArrowIcon from '@/components/ui/ArrowIcon'
import { SITE } from '@/lib/constants'
import { pagesSEO, breadcrumbSchema, localBusinessSchema } from '@/lib/seo'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const seo = pagesSEO.contact

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={seo.path}
        keywords={seo.keywords}
        schemas={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <PageHero
        title="Let's Talk"
        subtitle="Tell us about your workspace — we will respond with clarity."
      />

      <section className="bg-cream px-4 pb-16 sm:px-6 sm:pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] uppercase tracking-luxury text-mute">
              Contact details
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,5vw,3rem)] text-ink md:text-5xl">
              {SITE.name}
            </h2>
            <p className="mt-2 text-sm uppercase tracking-wide-luxury text-gold-deep">
              {SITE.tagline}
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <p className="text-[11px] uppercase tracking-luxury text-mute">
                  Mobile
                </p>
                <div className="mt-2 space-y-1">
                  {SITE.phone.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, '')}`}
                      className="block text-lg text-ink hover:text-gold-deep"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-luxury text-mute">
                  Email
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 block text-lg text-ink hover:text-gold-deep"
                >
                  {SITE.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-luxury text-mute">
                  Location
                </p>
                <p className="mt-2 text-lg text-ink">{SITE.location}</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="border border-line bg-cream-soft p-8 md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <label className="block">
                <span className="text-[11px] uppercase tracking-luxury text-mute">
                  Name
                </span>
                <input
                  required
                  name="name"
                  className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 outline-none focus:border-gold"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-luxury text-mute">
                  Email
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 outline-none focus:border-gold"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-[11px] uppercase tracking-luxury text-mute">
                  Phone
                </span>
                <input
                  name="phone"
                  className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 outline-none focus:border-gold"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-[11px] uppercase tracking-luxury text-mute">
                  Project details
                </span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="mt-2 w-full resize-none border-b border-ink/20 bg-transparent py-3 outline-none focus:border-gold"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-ink px-6 py-3.5 text-[12px] uppercase tracking-wide-luxury text-cream transition hover:bg-gold-deep sm:mt-10 sm:w-auto sm:px-8"
            >
              <span>{sent ? 'Message noted' : 'Send enquiry'}</span>
              <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
            </button>
            {sent && (
              <p className="mt-4 text-sm text-mute">
                Thank you. Reach us directly at {SITE.email} or {SITE.phone[0]}.
              </p>
            )}
          </motion.form>
        </div>
      </section>
    </>
  )
}
