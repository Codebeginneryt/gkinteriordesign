import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '@/components/ui/Button'
import LazyImage from '@/components/common/LazyImage'
import { projects } from '@/data/content'
import { DESKTOP_MQ } from '@/lib/media'

gsap.registerPlugin(ScrollTrigger)

const FRAME_EXTRAS = [
  {
    src: '/images/extreme-group/suncity-0006.jpg',
    label: 'Extreme Group — Suncity',
    meta: 'Living · Dining',
    to: '/projects/extreme-group',
  },
  {
    src: '/images/extreme-group/suncity-0012.jpg',
    label: 'Extreme Group — Suncity',
    meta: 'Spatial views',
    to: '/projects/extreme-group',
  },
  {
    src: '/images/hero/office.jpg',
    label: 'Corporate workspace',
    meta: 'Turnkey fit-out',
    to: '/projects',
  },
  {
    src: '/images/rebim-2/interior-3.jpg',
    label: 'Interior study',
    meta: 'Material & light',
    to: '/projects',
  },
]

export default function HorizontalParallax() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)

  const slides = [
    ...projects.slice(0, 7).map((p) => ({
      src: p.image,
      label: p.name,
      meta: `${p.type} · ${p.location}`,
      to: `/projects/${p.id}`,
    })),
    ...FRAME_EXTRAS,
  ]

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const progress = progressRef.current
    if (!section || !track) return undefined

    const mq = window.matchMedia(DESKTOP_MQ)
    let ctx

    const setup = () => {
      ctx?.revert()
      ctx = undefined
      if (!mq.matches) return

      ctx = gsap.context(() => {
        const getTravel = () => {
          const stage = section.querySelector('.parallax-stage')
          const stageWidth = stage?.clientWidth ?? window.innerWidth
          return Math.max(track.scrollWidth - stageWidth + 24, 0)
        }

        gsap.to(track, {
          x: () => -getTravel(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress) {
                progress.style.transform = `scaleX(${self.progress})`
              }
            },
          },
        })
      }, section)
    }

    setup()
    mq.addEventListener('change', setup)
    return () => {
      mq.removeEventListener('change', setup)
      ctx?.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative hidden overflow-hidden border-y border-line py-12 md:block md:py-16 lg:py-20"
      style={{
        background:
          'linear-gradient(180deg, #f4f0e6 0%, #faf7f0 45%, #efe8da 100%)',
      }}
    >
      <div className="mx-auto flex max-w-[100vw] flex-col gap-8 md:flex-row md:items-end md:gap-0">
        <aside className="relative z-10 shrink-0 px-4 sm:px-6 md:w-[min(34vw,380px)] md:px-10 lg:w-[400px]">
          <p className="text-[10px] uppercase tracking-luxury text-gold-deep sm:text-[11px]">
            Selected frames
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.65rem,4vw,2.75rem)] font-medium leading-[1.1] text-ink sm:mt-3">
            A walk through
            <br className="hidden sm:block" /> the portfolio
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute sm:mt-4 sm:text-[15px]">
            Scroll to glide across interiors — planning, visualisation, and
            finished commercial spaces.
          </p>
          <div className="mt-6">
            <Button to="/projects" variant="solid" className="w-full sm:w-auto">
              Open all projects
            </Button>
          </div>
        </aside>

        <div className="parallax-stage relative min-w-0 flex-1 overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max items-end gap-5 px-4 sm:gap-7 sm:px-8 md:gap-8 md:px-10"
            style={{ willChange: 'transform' }}
          >
            {slides.map((slide, index) => {
              const tall = index % 3 === 1
              return (
                <Link
                  key={`${slide.src}-${index}`}
                  to={slide.to}
                  className="group flex w-[70vw] shrink-0 flex-col sm:w-[42vw] md:w-[34vw] lg:w-[28vw]"
                >
                  <div
                    className={`relative overflow-hidden bg-cream-deep ${
                      tall
                        ? 'h-[42vh] max-h-[420px] sm:h-[48vh]'
                        : 'h-[34vh] max-h-[360px] sm:h-[40vh]'
                    }`}
                  >
                    <LazyImage
                      src={slide.src}
                      alt={slide.label}
                      fill
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3 sm:mt-4">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-gold-deep">
                        {String(index + 1).padStart(2, '0')} · {slide.meta}
                      </p>
                      <p className="mt-1 truncate font-display text-base font-medium leading-snug text-ink sm:text-xl">
                        {slide.label}
                      </p>
                    </div>
                    <span
                      className="mt-1 shrink-0 text-[11px] uppercase tracking-[0.14em] text-mute transition group-hover:text-ink"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>

          <div className="mt-6 px-4 sm:px-8 md:px-10">
            <div className="h-px bg-line">
              <div
                ref={progressRef}
                className="h-full origin-left bg-gold-deep"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
