import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LazyImage from '@/components/common/LazyImage'
import { projects } from '@/data/content'
import { DESKTOP_MQ } from '@/lib/media'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectsParallaxStrip() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  const frames = projects.flatMap((p) =>
    (p.gallery || [p.image])
      .filter((src) => !/\.(mp4|webm|ogg)(\?|$)/i.test(src))
      .slice(0, 2)
      .map((src) => ({
        src,
        label: p.name,
      }))
  )

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    const mq = window.matchMedia(DESKTOP_MQ)
    let ctx

    const setup = () => {
      ctx?.revert()
      ctx = undefined
      gsap.set(track, { clearProps: 'transform' })
      if (!mq.matches) return

      ctx = gsap.context(() => {
        const getTravel = () =>
          Math.max(track.scrollWidth - section.clientWidth, 0)

        gsap.to(track, {
          x: () => -getTravel(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: () =>
              `+=${Math.max(getTravel() * 0.7, window.innerHeight * 0.5)}`,
            scrub: 1.15,
            invalidateOnRefresh: true,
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
      className="hidden overflow-hidden border-b border-line bg-cream py-8 md:block md:py-10"
    >
      <div className="mb-4 px-4 sm:mb-5 sm:px-6 md:px-10">
        <p className="text-[10px] uppercase tracking-luxury text-mute sm:text-[11px]">
          Portfolio frames
        </p>
      </div>
      <div
        ref={trackRef}
        className="flex w-max gap-3 px-4 sm:gap-4 sm:px-6 md:px-10"
        style={{ willChange: 'transform' }}
      >
        {frames.map((frame, index) => (
          <div
            key={`${frame.src}-${index}`}
            className="relative h-28 w-44 shrink-0 overflow-hidden bg-cream-deep sm:h-36 sm:w-56 md:h-40 md:w-64"
          >
            <LazyImage
              src={frame.src}
              alt={frame.label}
              fill
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
