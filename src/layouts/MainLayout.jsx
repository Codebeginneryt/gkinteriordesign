import { Outlet } from 'react-router-dom'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop'
import CustomCursor from '@/components/CustomCursor/CustomCursor'
import { LenisProvider } from '@/providers/LenisProvider'

export default function MainLayout() {
  return (
    <LenisProvider>
      <div className="relative flex min-h-screen flex-col bg-cream text-ink">
        <ScrollToTop />
        <CustomCursor />
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  )
}
