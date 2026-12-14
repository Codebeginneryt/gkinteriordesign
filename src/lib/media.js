/** Desktop breakpoint — parallax / heavy scroll effects only above this */
export const DESKTOP_MQ = '(min-width: 768px)'

export function isDesktop() {
  if (typeof window === 'undefined') return false
  return window.matchMedia(DESKTOP_MQ).matches
}
