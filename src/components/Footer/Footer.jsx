import { Link } from 'react-router-dom'
import { SITE, NAV_LINKS } from '@/lib/constants'
import Logo from '@/components/common/Logo'
import ArrowIcon from '@/components/ui/ArrowIcon'

function InstagramIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="4.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  )
}

function LinkedInIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V20.4h3.38V8.5ZM5.25 3.6a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 20.4h-3.37v-5.8c0-1.38-.03-3.16-1.93-3.16-1.93 0-2.23 1.5-2.23 3.06v5.9H9.54V8.5h3.24v1.63h.05c.45-.85 1.55-1.75 3.19-1.75 3.41 0 4.42 2.24 4.42 5.16v6.86Z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: SITE.social.instagram,
    Icon: InstagramIcon,
  },
  {
    label: 'LinkedIn',
    href: SITE.social.linkedin,
    Icon: LinkedInIcon,
  },
]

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
              <div className="mt-5">
                <p
                  className="text-[11px] uppercase tracking-[0.22em]"
                  style={{ color: '#7a6f63' }}
                >
                  Follow us
                </p>
                <div className="mt-3 flex items-center gap-3">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`${label} — GK Interior`}
                      title={`Follow GK Interior on ${label}`}
                      className="social-icon-link inline-flex h-10 w-10 items-center justify-center"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  ))}
                </div>
              </div>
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
