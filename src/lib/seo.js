import { SITE, SOCIAL_PROFILES } from '@/lib/constants'
import { projects, services } from '@/data/content'

export const SITE_URL = 'https://gkinteriordesign.com'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero/reception.jpg`

export const DEFAULT_KEYWORDS = [
  'GK Interior',
  'GK Interior Design',
  'GK Interior Gurugram',
  'Inside Studio',
  'corporate interior design Gurugram',
  'corporate interior designer Gurgaon',
  'office interior designer Gurgaon',
  'office interior design Gurugram',
  'turnkey fit-out solutions',
  'turnkey office interiors Gurugram',
  'commercial interior design India',
  'commercial office interiors Delhi NCR',
  'office space planning Gurugram',
  'corporate office interiors',
  '3D visualisation interior design',
  'interior design Gurugram',
  'best interior designer for office Gurugram',
  'Govind Ram GK Interior',
  'office renovation Gurugram',
  'modular office furniture planning',
  'gk_interior98 Instagram',
  'GK Interior LinkedIn',
].join(', ')

export const pagesSEO = {
  home: {
    title: 'GK Interior | Corporate Interior Design & Turnkey Fit-Out in Gurugram',
    description:
      'GK Interior Inside Studio — leading corporate interior designers in Gurugram for office space planning, 3D visualisation, and turnkey fit-out. Design | Planning | Execution.',
    path: '/',
    keywords: DEFAULT_KEYWORDS,
  },
  about: {
    title: 'About GK Interior | Corporate Interior Design Studio in Gurugram',
    description:
      'About GK Interior Inside Studio and founder Govind Ram. We create inspiring, functional corporate workspaces across Gurugram and Delhi NCR with design and turnkey execution.',
    path: '/about',
    keywords:
      'about GK Interior, Govind Ram founder, corporate interior studio Gurugram, Inside Studio, office interior company Gurgaon, best office interior designer Gurugram',
  },
  services: {
    title: 'Interior Design Services | Planning & Turnkey Fit-Out | GK Interior',
    description:
      'Corporate space planning, 3D visualisation, working drawings, materials, and turnkey office fit-out services by GK Interior in Gurugram and Delhi NCR.',
    path: '/services',
    keywords:
      'office interior services Gurugram, turnkey fit-out Gurgaon, space planning services, 3D visualisation interiors, corporate office design services India',
  },
  projects: {
    title: 'Projects Showcase | Commercial Office Interiors by GK Interior',
    description:
      'Browse GK Interior commercial projects: Extreme Group Suncity, Navraj Sales Gallery, M3M Urbana, Rise Infraventure, Baani Address and more office interiors.',
    path: '/projects',
    keywords:
      'GK Interior projects, Extreme Group Suncity interiors, commercial office portfolio Gurugram, Navraj sales gallery, M3M Urbana interiors, office fit-out projects',
  },
  contact: {
    title: 'Contact GK Interior | Corporate Interior Design Enquiry Gurugram',
    description:
      'Contact GK Interior for corporate interior design and turnkey fit-out. Call +91 8398094695 / +91 8053540052 or email insidestudio1998@gmail.com — Gurugram, Haryana.',
    path: '/contact',
    keywords:
      'contact GK Interior, interior designer Gurugram phone, office fit-out enquiry, insidestudio1998@gmail.com, hire office interior designer Gurgaon',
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
    keywords: `${project.name}, ${project.type}, GK Interior project, corporate interior ${project.location}, office interior design Gurugram`,
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: `${SITE.name} Inside Studio`,
    legalName: `${SITE.name} Inside Studio`,
    alternateName: ['GK Interior', 'GK Interior Design', 'Inside Studio', 'GK Interior Gurugram'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: absoluteImage('/images/brand/logo.svg'),
    },
    image: [
      DEFAULT_OG_IMAGE,
      absoluteImage('/images/team/govind-ram.jpg'),
      absoluteImage('/images/hero/workspace.png'),
    ],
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
      { '@type': 'City', name: 'Gurgaon' },
      { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Corporate Interior Design',
      'Office Space Planning',
      'Turnkey Fit-Out',
      '3D Visualisation',
      'Commercial Office Interiors',
      'Working Drawings',
      'Office Furniture Planning',
    ],
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: SITE.founder.name,
      jobTitle: SITE.founder.role,
      image: absoluteImage('/images/team/govind-ram.jpg'),
      worksFor: { '@id': `${SITE_URL}/#organization` },
      sameAs: SOCIAL_PROFILES,
      url: SITE_URL,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone[0],
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone[1],
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: SOCIAL_PROFILES,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'GK Interior Services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.summary,
        },
      })),
    },
  }
}

/** Standalone social profile entities for richer entity linking */
export function socialProfileSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#social-profiles`,
    name: `${SITE.name} Inside Studio`,
    url: SITE_URL,
    sameAs: SOCIAL_PROFILES,
    brand: {
      '@type': 'Brand',
      name: SITE.name,
      logo: absoluteImage('/images/brand/logo.svg'),
      sameAs: SOCIAL_PROFILES,
    },
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${SITE.name} | Inside Studio`,
    alternateName: 'GK Interior Design Gurugram',
    description: pagesSEO.home.description,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/projects?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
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
    name: 'Corporate Interior Design & Turnkey Fit-Out',
    serviceType: 'Corporate Interior Design & Turnkey Fit-Out',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: ['Gurugram', 'Gurgaon', 'Delhi NCR', 'India'],
    description: pagesSEO.services.description,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Interior services',
      itemListElement: services.flatMap((service) =>
        service.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: item,
            provider: { '@id': `${SITE_URL}/#organization` },
          },
        }))
      ),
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
    keywords: `${project.name}, ${project.type}, GK Interior`,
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
    name: 'GK Interior Project Showcase',
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(`/projects/${project.id}`),
      name: project.name,
      image: absoluteImage(project.image),
    })),
  }
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: `${SITE.name} Inside Studio`,
    image: [DEFAULT_OG_IMAGE, absoluteImage('/images/team/govind-ram.jpg')],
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
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.4595,
      longitude: 77.0266,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    sameAs: SOCIAL_PROFILES,
  }
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Who is the best corporate interior designer in Gurugram?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'GK Interior Inside Studio, founded by Govind Ram, provides corporate interior design, space planning, and turnkey fit-out solutions for offices across Gurugram and Delhi NCR.',
        },
      },
      {
        '@type': 'Question',
        name: 'What services does GK Interior offer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'GK Interior offers corporate office space planning, 2D/3D visualisation, working drawings, material selection, and end-to-end turnkey interior execution including civil, flooring, ceiling, electrical, and furniture works.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I contact GK Interior for an office interior project?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Call +91 8398094695 or +91 8053540052, email insidestudio1998@gmail.com, or use the contact form at https://gkinteriordesign.com/contact.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does GK Interior handle turnkey office fit-out?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. GK Interior delivers design and turnkey execution under one roof — from planning and drawings to site coordination, finishing, and handover.',
        },
      },
    ],
  }
}
