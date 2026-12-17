import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || ''

function ensureGtag() {
  if (!GA_ID || typeof window === 'undefined') return false
  if (window.gtag) return true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, {
    send_page_view: false,
    anonymize_ip: true,
  })
  return true
}

function trackPageview(path) {
  if (!ensureGtag()) return
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  })
}

/**
 * Google Analytics 4 — loads gtag and tracks SPA route changes.
 * Set VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX in .env
 */
export default function GoogleAnalytics() {
  const location = useLocation()

  useEffect(() => {
    if (!GA_ID) return undefined

    ensureGtag()
    const path = `${location.pathname}${location.search}`
    trackPageview(path)
  }, [location.pathname, location.search])

  if (!GA_ID) return null

  return (
    <Helmet>
      <link rel="preconnect" href="https://www.googletagmanager.com" />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
    </Helmet>
  )
}

export { GA_ID }
