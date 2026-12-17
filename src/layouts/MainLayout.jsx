import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop'
import CustomCursor from '@/components/CustomCursor/CustomCursor'
import GoogleAnalytics from '@/components/Analytics/GoogleAnalytics'
import { LenisProvider } from '@/providers/LenisProvider'

export default function MainLayout() {
  const location = useLocation()

  return (
    <LenisProvider>
      <div className="relative flex min-h-screen max-w-[100%] flex-col overflow-x-hidden bg-cream text-ink">
        <GoogleAnalytics />
        <ScrollToTop />
        <CustomCursor />
        <Navbar />
        {/* key forces a clean remount on every route — prevents blank SPA pages */}
        <main className="flex-1" id="main-content">
          <Outlet key={location.pathname} />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  )
}
