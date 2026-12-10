import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import Logo from '@/components/common/Logo'
import { useLenisInstance } from '@/providers/LenisProvider'

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const lenis = useLenisInstance()
  const lastY = useRef(0)
  const stopTimer = useRef(null)

  useEffect(() => {
    setOpen(false)
    setHidden(false)
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = (scrollY) => {
      const y = typeof scrollY === 'number' ? scrollY : window.scrollY || 0
      const goingDown = y > lastY.current + 4
      const goingUp = y < lastY.current - 4

      setScrolled(y > 32)

      if (open) {
        setHidden(false)
      } else if (y < 40) {
        setHidden(false)
      } else if (goingDown) {
        setHidden(true)
      } else if (goingUp) {
        setHidden(false)
      }

      lastY.current = y

      if (stopTimer.current) clearTimeout(stopTimer.current)
      stopTimer.current = setTimeout(() => {
        setHidden(false)
      }, 180)
    }

    if (lenis) {
      const onLenisScroll = (e) => handleScroll(e.scroll)
      lenis.on('scroll', onLenisScroll)
      handleScroll(lenis.scroll || 0)
      return () => {
        lenis.off('scroll', onLenisScroll)
        if (stopTimer.current) clearTimeout(stopTimer.current)
      }
    }

    const onWindowScroll = () => handleScroll(window.scrollY)
    window.addEventListener('scroll', onWindowScroll, { passive: true })
    handleScroll(window.scrollY)
    return () => {
      window.removeEventListener('scroll', onWindowScroll)
      if (stopTimer.current) clearTimeout(stopTimer.current)
    }
  }, [lenis, open])

  const atTop = isHome && !scrolled && !open
  const useBlurBar = scrolled || !isHome || open
  const lightText = atTop

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      )}
      style={
        useBlurBar
          ? {
              backgroundColor: 'rgba(244, 240, 230, 0.55)',
              backdropFilter: 'blur(18px) saturate(160%)',
              WebkitBackdropFilter: 'blur(18px) saturate(160%)',
              borderBottom: '1px solid rgba(217, 208, 192, 0.45)',
            }
          : {
              background:
                'linear-gradient(180deg, rgba(8,6,4,0.72) 0%, rgba(8,6,4,0.35) 65%, rgba(8,6,4,0) 100%)',
            }
      }
    >
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 md:h-[72px] md:px-8">
        {/* Left: desktop nav / mobile spacer for balance */}
        <div className="flex min-w-10 flex-1 items-center justify-start">
          <nav className="hidden items-center gap-5 xl:gap-8 lg:flex">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] transition-opacity hover:opacity-70 xl:text-[13px] xl:tracking-[0.22em]"
                style={{ color: lightText ? '#faf7f0' : '#1c1712' }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          {/* Mobile: empty equal-width slot so logo stays visually centered */}
          <span className="block h-10 w-10 lg:hidden" aria-hidden />
        </div>

        {/* Center logo — compact cropped mark */}
        <Link
          to="/"
          className="relative z-10 flex max-h-12 shrink-0 items-center justify-center"
          aria-label="GK Interior home"
        >
          <Logo
            compact
            showWordmark
            light={lightText}
            className="items-center"
            markClassName="!h-6 w-auto sm:!h-7 md:!h-8"
            wordmarkClassName="!text-[7px] sm:!text-[8px]"
          />
        </Link>

        {/* Right: desktop links + CTA / mobile hamburger */}
        <div className="flex min-w-11 flex-1 items-center justify-end gap-3 sm:gap-5">
          <nav className="hidden items-center gap-5 xl:gap-8 lg:flex">
            {NAV_LINKS.slice(2).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] transition-opacity hover:opacity-70 xl:text-[13px] xl:tracking-[0.22em]"
                style={{ color: lightText ? '#faf7f0' : '#1c1712' }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden items-center px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-90 md:inline-flex xl:px-5 xl:py-2.5 xl:text-[13px]"
            style={
              lightText
                ? { backgroundColor: '#faf7f0', color: '#1c1712' }
                : { backgroundColor: '#1c1712', color: '#faf7f0' }
            }
          >
            Let&apos;s Talk
          </Link>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="relative z-50 flex h-10 w-10 shrink-0 items-center justify-center lg:hidden"
            style={{ color: lightText ? '#faf7f0' : '#1c1712' }}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={cn(
                  'block h-[1.5px] w-full origin-center bg-current transition-transform duration-300',
                  open && 'translate-y-[7.25px] rotate-45'
                )}
              />
              <span
                className={cn(
                  'block h-[1.5px] w-full bg-current transition-opacity duration-200',
                  open && 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'block h-[1.5px] w-full origin-center bg-current transition-transform duration-300',
                  open && '-translate-y-[7.25px] -rotate-45'
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-[#d9d0c0]/60 px-5 py-6 sm:px-6 lg:hidden"
            style={{
              backgroundColor: 'rgba(244, 240, 230, 0.96)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className="border-b border-[#d9d0c0]/70 py-3.5 text-2xl sm:text-3xl"
                  style={{ color: '#1c1712' }}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-5 inline-flex w-full items-center justify-center px-6 py-3.5 text-[12px] uppercase tracking-[0.16em] sm:w-fit"
                style={{ backgroundColor: '#1c1712', color: '#faf7f0' }}
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
