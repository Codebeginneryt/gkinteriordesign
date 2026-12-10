import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenisInstance } from '@/providers/LenisProvider'

export default function ScrollToTop() {
  const { pathname, search } = useLocation()
  const lenis = useLenisInstance()

  useEffect(() => {
    const goTop = () => {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      }
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }

    goTop()
    // Re-run after paint in case route content mounts late
    const id = requestAnimationFrame(goTop)
    return () => cancelAnimationFrame(id)
  }, [pathname, search, lenis])

  return null
}
