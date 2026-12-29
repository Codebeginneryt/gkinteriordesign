import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import SectionHeading from '@/components/common/SectionHeading'
import LazyImage from '@/components/common/LazyImage'
import Button from '@/components/ui/Button'
import { projects } from '@/data/content'
import { flipPopIn } from '@/lib/projectMotion'

export default function FeaturedWorks() {
  const sectionRef = useRef(null)
  const featured = projects.slice(0, 6)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return undefined

    const ctx = gsap.context(() => {
      flipPopIn('.work-card', {
        scope: root,
        start: 'top 92%',
        stagger: 0.08,
        duration: 1,
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="overflow-x-hidden bg-cream py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Works"
            title="Our work. Our experience."
            subtitle="Commercial space planning, interior design, technical drawings and project execution."
          />
          <Button to="/projects" variant="solid" className="w-full shrink-0 sm:w-auto">
            View more projects
          </Button>
        </div>

        <div
          className="mt-10 grid gap-4 overflow-hidden sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: '1200px' }}
        >
          {featured.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="work-card group block overflow-hidden [transform-style:preserve-3d] will-change-transform"
            >
              <article className="relative aspect-[3/4] w-full overflow-hidden bg-[#1c1712] sm:aspect-[4/5]">
                {project.video ? (
                  <video
                    src={project.video}
                    poster={project.image}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-hidden
                  />
                ) : (
                  <LazyImage
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(8,6,4,0.05) 35%, rgba(8,6,4,0.55) 68%, rgba(8,6,4,0.92) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] sm:text-[11px]"
                    style={{ color: '#d4b56a' }}
                  >
                    {project.type}
                  </p>
                  <h3
                    className="mt-2 text-xl font-medium leading-tight sm:text-2xl md:text-[1.75rem]"
                    style={{ color: '#faf7f0' }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="mt-1.5 text-xs sm:text-sm"
                    style={{ color: 'rgba(250,247,240,0.72)' }}
                  >
                    {project.location}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
