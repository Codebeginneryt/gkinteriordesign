import { Helmet } from 'react-helmet-async'
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  DEFAULT_KEYWORDS,
  absoluteUrl,
  absoluteImage,
  organizationSchema,
  websiteSchema,
  socialProfileSchema,
} from '@/lib/seo'
import { SITE, SOCIAL_PROFILES } from '@/lib/constants'

const SITE_VERIFICATION = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || ''

export default function SEO({
  title,
  description,
  path = '/',
  image,
  keywords = DEFAULT_KEYWORDS,
  type = 'website',
  noindex = false,
  schemas = [],
}) {
  const fullTitle = title?.includes('GK Interior')
    ? title
    : `${title} | ${SITE.name}`
  const canonical = absoluteUrl(path)
  const ogImage = absoluteImage(image || DEFAULT_OG_IMAGE)
  const robots = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  const jsonLd = [
    organizationSchema(),
    websiteSchema(),
    socialProfileSchema(),
    ...schemas.filter(Boolean),
  ]

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en-IN" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={`${SITE.name} Inside Studio`} />
      <meta name="creator" content={`${SITE.name} Inside Studio`} />
      <meta name="publisher" content={`${SITE.name} Inside Studio`} />
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      <meta name="bingbot" content={robots} />
      <meta name="theme-color" content="#f4f0e6" />
      <meta name="msapplication-TileColor" content="#f4f0e6" />
      <meta name="format-detection" content="telephone=yes" />
      <meta name="geo.region" content="IN-HR" />
      <meta name="geo.placename" content="Gurugram" />
      <meta name="geo.position" content="28.4595;77.0266" />
      <meta name="ICBM" content="28.4595, 77.0266" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="3 days" />
      <meta name="rating" content="general" />
      <meta name="distribution" content="global" />
      <meta name="coverage" content="Worldwide" />
      <meta name="target" content="all" />
      <meta name="HandheldFriendly" content="true" />
      <meta name="MobileOptimized" content="width" />
      <meta name="category" content="Interior Design, Architecture, Construction" />
      <meta name="subject" content="Corporate Interior Design and Turnkey Fit-Out" />
      <meta name="copyright" content={`${SITE.name} Inside Studio`} />

      {SITE_VERIFICATION ? (
        <meta name="google-site-verification" content={SITE_VERIFICATION} />
      ) : null}

      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en-IN" href={canonical} />
      <link rel="alternate" hrefLang="en" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={`${SITE.name} | Inside Studio`} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:locale:alternate" content="en_US" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {/* Social profiles — helps Google associate brand entity */}
      {SOCIAL_PROFILES.map((url) => (
        <meta key={`og-see-${url}`} property="og:see_also" content={url} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={fullTitle} />

      {/* Identity links (Instagram + LinkedIn) */}
      {SOCIAL_PROFILES.map((url) => (
        <link key={`me-${url}`} rel="me" href={url} />
      ))}
      <link rel="author" href={SITE.social.linkedin} />
      <meta name="instagram:site" content={SITE.social.instagramHandle} />

      {/* App / brand */}
      <meta name="application-name" content={SITE.name} />
      <meta name="apple-mobile-web-app-title" content={SITE.name} />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <link rel="manifest" href="/site.webmanifest" />
      <link rel="icon" type="image/svg+xml" href="/images/brand/logo.svg" />
      <link rel="apple-touch-icon" href="/images/brand/logo-transparent.png" />

      {jsonLd.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}

      <link rel="dns-prefetch" href={SITE_URL} />
      <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
    </Helmet>
  )
}
