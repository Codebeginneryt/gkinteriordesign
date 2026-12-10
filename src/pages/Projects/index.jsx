import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '@/components/common/PageHero'
import Button from '@/components/ui/Button'
import SEO from '@/components/SEO/SEO'
import { projects } from '@/data/content'
import { useLenisInstance } from '@/providers/LenisProvider'
import {
  pagesSEO,
  getProjectSEO,
  breadcrumbSchema,
  projectSchema,
  projectsItemListSchema,
} from '@/lib/seo'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectsPage() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const lenis = useLenisInstance()
  const gridRef = useRef(null)
  const selected = projectId
    ? projects.find((p) => p.id === projectId) || null
    : null
  const listSeo = pagesSEO.projects
  const detailSeo = selected ? getProjectSEO(selected) : null

  useEffect(() => {
    if (selected) return undefined
    const ctx = gsap.context(() => {
      gsap.from('.project-tile', {
        y: 42,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 84%' },
      })
    }, gridRef)
    return () => ctx.revert()
  }, [selected])

  useEffect(() => {
    if (!projectId) return
    const exists = projects.some((p) => p.id === projectId)
    if (!exists) navigate('/projects', { replace: true })
  }, [projectId, navigate])

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo({ top: 0, behavior: 'auto' })
  }, [projectId, lenis])

  const gallery = selected
    ? selected.gallery?.length
      ? selected.gallery
      : [selected.image]
    : []

  if (selected) {
    return (
      <>
        <SEO
          title={detailSeo.title}
          description={detailSeo.description}
          path={detailSeo.path}
          image={detailSeo.image}
          keywords={detailSeo.keywords}
          type="article"
          schemas={[
            projectSchema(selected),
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Projects', path: '/projects' },
              { name: selected.name, path: `/projects/${selected.id}` },
            ]),
          ]}
        />
        <PageHero
          title={selected.name}
          subtitle={`${selected.type} · ${selected.location}`}
        />

        <motion.section
          key={selected.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-[#f4f0e6] px-4 py-10 sm:px-6 sm:py-14 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <Link
              to="/projects"
              className="mb-8 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] transition-opacity hover:opacity-70"
              style={{ color: '#1c1712' }}
            >
              ← Back to all projects
            </Link>

            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p
                  className="text-[12px] uppercase tracking-[0.28em]"
                  style={{ color: '#8c6d2f' }}
                >
                  Project details
                </p>
                <h2
                  className="mt-3 text-[clamp(1.85rem,5vw,3rem)] font-medium leading-tight md:text-5xl"
                  style={{ color: '#1c1712' }}
                >
                  {selected.name}
                </h2>
                <p
                  className="mt-3 text-[13px] uppercase tracking-[0.16em]"
                  style={{ color: '#8c6d2f' }}
                >
                  {selected.type} · {selected.location}
                </p>
                <p
                  className="mt-6 max-w-xl text-lg leading-relaxed"
                  style={{ color: '#7a6f63' }}
                >
                  {selected.description}
                </p>
                <div className="mt-8">
                  <Button to="/contact" variant="solid">
                    Discuss this project
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-16 border-t border-[#d9d0c0] pt-12">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p
                    className="text-[12px] uppercase tracking-[0.28em]"
                    style={{ color: '#7a6f63' }}
                  >
                    Project gallery
                  </p>
                  <h3
                    className="mt-2 text-[clamp(1.5rem,4vw,2.25rem)] font-medium md:text-4xl"
                    style={{ color: '#1c1712' }}
                  >
                    All images
                  </h3>
                </div>
                <p
                  className="text-[13px] uppercase tracking-[0.14em]"
                  style={{ color: '#7a6f63' }}
                >
                  {gallery.length} photos
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {gallery.map((src, index) => (
                  <motion.div
                    key={`${selected.id}-${src}-${index}`}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="overflow-hidden bg-[#e8e0d0]"
                  >
                    <img
                      src={src}
                      alt={`${selected.name} ${index + 1}`}
                      className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105"
                    />
                  </motion.div>
                ))}
              </div>

              <div className="mt-12">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-medium uppercase tracking-[0.14em]"
                  style={{ backgroundColor: '#1c1712', color: '#faf7f0' }}
                >
                  ← Back to all projects
                </Link>
              </div>
            </div>
          </div>
        </motion.section>
      </>
    )
  }

  return (
    <>
      <SEO
        title={listSeo.title}
        description={listSeo.description}
        path={listSeo.path}
        keywords={listSeo.keywords}
        image="/images/hero/reception.jpg"
        schemas={[
          projectsItemListSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
          ]),
        ]}
      />
      <PageHero
        title="Project Showcase"
        subtitle="Iconic commercial interiors · Design & planning · Turnkey execution"
      />

      <motion.section
        key="all-projects"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="bg-[#faf7f0] px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                className="text-[12px] uppercase tracking-[0.28em]"
                style={{ color: '#7a6f63' }}
              >
                All works
              </p>
              <h2
                className="mt-3 text-[clamp(1.85rem,5vw,3rem)] font-medium md:text-5xl"
                style={{ color: '#1c1712' }}
              >
                Browse the portfolio
              </h2>
            </div>
            <p
              className="max-w-md text-base leading-relaxed"
              style={{ color: '#7a6f63' }}
            >
              Select a project to open its full image gallery.
            </p>
          </div>

          <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="project-tile group block overflow-hidden text-left"
              >
                <article className="relative aspect-[3/4] overflow-hidden bg-[#1c1712] sm:aspect-[4/5]">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(8,6,4,0.05) 35%, rgba(8,6,4,0.55) 68%, rgba(8,6,4,0.92) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <p
                      className="text-[10px] uppercase tracking-[0.2em] sm:text-[11px]"
                      style={{ color: '#d4b56a' }}
                    >
                      {project.type}
                    </p>
                    <p
                      className="mt-2 text-xl font-medium leading-tight sm:text-2xl md:text-3xl"
                      style={{ color: '#faf7f0' }}
                    >
                      {project.name}
                    </p>
                    <p
                      className="mt-1 text-xs sm:text-sm"
                      style={{ color: 'rgba(250,247,240,0.7)' }}
                    >
                      {project.location}
                    </p>
                    <p
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] sm:mt-4 sm:text-[12px]"
                      style={{ color: '#faf7f0' }}
                    >
                      <span>View gallery</span>
                      <svg
                        className="h-3 w-3 shrink-0"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  )
}
