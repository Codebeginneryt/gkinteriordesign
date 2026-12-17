import HeroSection from '@/components/Home/HeroSection'
import BrandStory from '@/components/Home/BrandStory'
import FounderSection from '@/components/Home/FounderSection'
import ServicesPreview from '@/components/Home/ServicesPreview'
import FeaturedWorks from '@/components/Home/FeaturedWorks'
import HorizontalParallax from '@/components/Home/HorizontalParallax'
import ProcessStrip from '@/components/Home/ProcessStrip'
import CtaBanner from '@/components/Home/CtaBanner'
import SEO from '@/components/SEO/SEO'
import {
  pagesSEO,
  localBusinessSchema,
  breadcrumbSchema,
  faqSchema,
  projectsItemListSchema,
} from '@/lib/seo'

export default function HomePage() {
  const seo = pagesSEO.home

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={seo.path}
        keywords={seo.keywords}
        schemas={[
          localBusinessSchema(),
          faqSchema(),
          projectsItemListSchema(),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />
      <HeroSection />
      <BrandStory />
      <FounderSection />
      <ServicesPreview />
      <FeaturedWorks />
      <HorizontalParallax />
      <ProcessStrip />
      <CtaBanner />
    </>
  )
}
