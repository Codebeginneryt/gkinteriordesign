export const SITE = {
  name: 'GK Interior',
  studio: 'Inside Studio',
  tagline: 'Corporate Interior Design & Turnkey Fit-Out Solutions',
  motto: 'Design | Planning | Execution',
  domain: 'gkinteriordesign.com',
  url: 'https://gkinteriordesign.com',
  phone: ['+91 8398094695', '+91 8053540052'],
  email: 'insidestudio1998@gmail.com',
  location: 'Gurugram, Haryana',
  founder: {
    name: 'Govind Ram',
    role: 'Founder & Director',
  },
  social: {
    instagram: 'https://www.instagram.com/gk_interior98/',
    linkedin: 'https://www.linkedin.com/company/145585251/',
    instagramHandle: '@gk_interior98',
  },
}

/** Ordered social profiles for SEO sameAs / rel=me */
export const SOCIAL_PROFILES = [
  SITE.social.instagram,
  SITE.social.linkedin,
]

export const NAV_LINKS = [
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]
