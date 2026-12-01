import { useState } from 'react'
import { useLanguage } from '../../context/useLanguage'
import { Navbar } from './Navbar'
import { MobileDrawer } from './MobileDrawer'
import { Footer } from './Footer'

export function MainLayout({ children }) {
  const { dir } = useLanguage()
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div dir={dir} className="min-h-screen flex flex-col bg-background text-text-main">
      <Navbar onOpenDrawer={() => setDrawerOpen(true)} />
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main className="flex-1 w-full pt-14.5 md:pt-17 lg:pt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}
