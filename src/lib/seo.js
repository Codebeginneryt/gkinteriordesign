import { SITE } from '@/lib/constants'
import { projects } from '@/data/content'

export const SITE_URL = 'https://gkinteriordesign.com'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero/reception.jpg`

export const DEFAULT_KEYWORDS = [
  'GK Interior',
  'GK Interior Design',
  'Inside Studio',
  'corporate interior design Gurugram',
  'office interior designer Gurgaon',
  'turnkey fit-out solutions',
  'commercial interior design India',
  'office space planning',
  'corporate office interiors',
  'interior design Gurugram',
  'turnkey office interiors',
  'Govind Ram GK Interior',
].join(', ')

export const pagesSEO = {
  home: {
    title: 'GK Interior | Corporate Interior Design & Turnkey Fit-Out in Gurugram',
    description:
      'GK Interior Inside Studio delivers corporate interior design, space planning, and turnkey fit-out solutions in Gurugram. Design | Planning | Execution for modern workspaces.',
    path: '/',
    keywords: DEFAULT_KEYWORDS,
  },
  about: {
    title: 'About GK Interior | Corporate Interior Design Studio in Gurugram',
    description:
      'Learn about GK Interior Inside Studio — vision, mission, and founder Govind Ram. Creating inspiring, functional corporate workspaces with design and turnkey execution.',
    path: '/about',
    keywords:
      'about GK Interior, Govind Ram, corporate interior studio Gurugram, Inside Studio, office interior company Gurgaon',
  },
  services: {
    title: 'Interior Design Services | Planning & Turnkey Fit-Out | GK Interior',
    description:
      'Complete office interior solutions: corporate space planning, 3D visualisation, working drawings, materials, and turnkey interior execution by GK Interior Gurugram.',
    path: '/services',
    keywords:
      'office interior services, turnkey fit-out Gurugram, space planning, 3D visualisation, corporate office design services India',
  },
  projects: {
    title: 'Projects Showcase | Commercial Office Interiors by GK Interior',
    description:
      'Explore GK Interior projects including Extreme Group Suncity, Navraj Sales Gallery, M3M Urbana, Rise Infraventure, Baani Address, and more commercial interiors.',
    path: '/projects',
    keywords:
      'GK Interior projects, Extreme Group Suncity, commercial office interiors portfolio, Navraj sales gallery, M3M Urbana interiors, Gurugram office projects',
  },
  contact: {
    title: 'Contact GK Interior | Corporate Interior Design Enquiry Gurugram',
    description:
      'Contact GK Interior Inside Studio for corporate interior design and turnkey fit-out enquiries. Call +91 8398094695 or email insidestudio1998@gmail.com — Gurugram, Haryana.',
    path: '/contact',
    keywords:
      'contact GK Interior, interior designer Gurugram contact, office fit-out enquiry, insidestudio1998@gmail.com',
  },
}

export function absoluteUrl(path = '/') {
  if (!path) return SITE_URL
  if (path.startsWith('http')) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export function absoluteImage(src) {
  if (!src) return DEFAULT_OG_IMAGE
  if (src.startsWith('http')) return src
  return `${SITE_URL}${src.startsWith('/') ? src : `/${src}`}`
}

export function getProjectSEO(project) {
  if (!project) return pagesSEO.projects
  return {
    title: `${project.name} | ${project.type} | GK Interior Projects`,
    description:
      project.description ||
      `${project.name} — ${project.type} by GK Interior Inside Studio in ${project.location}.`,
    path: `/projects/${project.id}`,
    image: absoluteImage(project.image),
    keywords: `${project.name}, ${project.type}, GK Interior project, corporate interior ${project.location}`,
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: `${SITE.name} Inside Studio`,
    alternateName: ['GK Interior', 'GK Interior Design', 'Inside Studio'],
    url: SITE_URL,
    logo: absoluteImage('/images/brand/logo.svg'),
    image: DEFAULT_OG_IMAGE,
    description: pagesSEO.home.description,
    email: SITE.email,
    telephone: SITE.phone,
    foundingDate: '2020',
    slogan: SITE.tagline,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.4595,
      longitude: 77.0266,
    },
    areaServed: [
      { '@type': 'City', name: 'Gurugram' },
      { '@type': 'City', name: 'Delhi NCR' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Corporate Interior Design',
      'Office Space Planning',
      'Turnkey Fit-Out',
      '3D Visualisation',
      'Commercial Office Interiors',
    ],
    founder: {
      '@type': 'Person',
      name: SITE.founder.name,
      jobTitle: SITE.founder.role,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone[0],
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: [SITE.social.instagram, SITE.social.linkedin],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${SITE.name} | Inside Studio`,
    description: pagesSEO.home.description,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  }
}

export function breadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function serviceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Corporate Interior Design & Turnkey Fit-Out',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'Gurugram, Delhi NCR, India',
    description: pagesSEO.services.description,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'INR',
    },
  }
}

export function projectSchema(project) {
  if (!project) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.description,
    image: absoluteImage(project.image),
    url: absoluteUrl(`/projects/${project.id}`),
    creator: { '@id': `${SITE_URL}/#organization` },
    about: project.type,
    locationCreated: {
      '@type': 'Place',
      name: project.location,
    },
  }
}

export function projectsItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(`/projects/${project.id}`),
      name: project.name,
    })),
  }
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: `${SITE.name} Inside Studio`,
    image: DEFAULT_OG_IMAGE,
    url: SITE_URL,
    telephone: SITE.phone[0],
    email: SITE.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
  }
}
