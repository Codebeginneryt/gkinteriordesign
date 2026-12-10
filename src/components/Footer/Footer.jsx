import { Link } from 'react-router-dom'
import { SITE, NAV_LINKS } from '@/lib/constants'
import Logo from '@/components/common/Logo'
import ArrowIcon from '@/components/ui/ArrowIcon'

export default function Footer() {
  return (
    <footer
      className="relative z-10 mt-auto w-full border-t border-[#d9d0c0]"
      style={{ backgroundColor: '#faf7f0', color: '#1c1712' }}
    >
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16 md:px-10 md:pt-20">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-[1.1fr_0.9fr_1fr] lg:gap-16">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.22em]"
              style={{ color: '#7a6f63' }}
            >
              Subscribe to our list
            </p>
            <form
              className="mt-5 flex items-end gap-3 border-b border-[#1c1712]/20 pb-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="Email address"
                className="w-full bg-transparent py-2 text-sm outline-none"
                style={{ color: '#1c1712' }}
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center px-3 py-2 transition hover:opacity-90"
                style={{ backgroundColor: '#1c1712', color: '#faf7f0' }}
                aria-label="Subscribe"
              >
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </form>
            <div className="mt-8 sm:mt-10">
              <Logo compact markClassName="!h-10 sm:!h-11" showWordmark />
              <p
                className="mt-1 text-[11px] uppercase tracking-[0.14em]"
                style={{ color: '#7a6f63' }}
              >
                {SITE.studio}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p
                className="text-[11px] uppercase tracking-[0.22em]"
                style={{ color: '#7a6f63' }}
              >
                Company
              </p>
              <ul className="mt-4 space-y-3 text-sm" style={{ color: '#3d342b' }}>
                <li>
                  <Link to="/about" className="hover:opacity-70">
                    Brand Story
                  </Link>
                </li>
                {NAV_LINKS.map((l) => (
                  <li key={l.path}>
                    <Link to={l.path} className="hover:opacity-70">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p
                className="text-[11px] uppercase tracking-[0.22em]"
                style={{ color: '#7a6f63' }}
              >
                Explore
              </p>
              <ul className="mt-4 space-y-3 text-sm" style={{ color: '#3d342b' }}>
                <li>
                  <Link to="/services" className="hover:opacity-70">
                    Design & Planning
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:opacity-70">
                    Turnkey Execution
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:opacity-70">
                    Commercial Projects
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:opacity-70">
                    Let&apos;s Connect
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <p
                className="text-[11px] uppercase tracking-[0.22em]"
                style={{ color: '#7a6f63' }}
              >
                Headquarter
              </p>
              <p
                className="mt-3 max-w-xs text-sm leading-relaxed"
                style={{ color: '#3d342b' }}
              >
                {SITE.location}
              </p>
              <div className="mt-4 space-y-1 text-sm" style={{ color: '#8c6d2f' }}>
                {SITE.phone.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s/g, '')}`}
                    className="block hover:underline"
                  >
                    {p}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p
                className="text-[11px] uppercase tracking-[0.22em]"
                style={{ color: '#7a6f63' }}
              >
                Enquiries
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-3 block text-sm hover:underline"
                style={{ color: '#8c6d2f' }}
              >
                {SITE.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden border-t border-[#d9d0c0] pt-6 sm:mt-16 sm:pt-8">
          <p
            className="text-[clamp(2rem,11vw,9rem)] font-medium leading-none tracking-[0.02em] sm:tracking-[0.04em]"
            style={{ color: '#1c1712' }}
          >
            GK INTERIOR
          </p>
          <div
            className="mt-5 flex flex-col gap-2 text-[10px] uppercase tracking-[0.12em] sm:mt-6 sm:gap-3 sm:tracking-[0.14em] md:flex-row md:items-center md:justify-between"
            style={{ color: '#7a6f63' }}
          >
            <p>© {new Date().getFullYear()}. All rights reserved.</p>
            <p>{SITE.motto}</p>
            <p className="max-w-xs md:max-w-none md:text-right">
              Projects shown reflect design & execution experience.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
