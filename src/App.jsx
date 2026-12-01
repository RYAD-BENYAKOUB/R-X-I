import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import { MainLayout } from './components/layout'

const HomePage = lazy(() =>
  import('./pages/HomePage').then((mod) => ({ default: mod.HomePage })),
)
const RyadPage = lazy(() =>
  import('./pages/RyadPage').then((mod) => ({ default: mod.RyadPage })),
)
const ImadPage = lazy(() =>
  import('./pages/ImadPage').then((mod) => ({ default: mod.ImadPage })),
)
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((mod) => ({ default: mod.WorkPage })),
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((mod) => ({ default: mod.ContactPage })),
)

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function RouteFallback() {
  return <div className="min-h-[60vh] w-full bg-background" aria-hidden="true" />
}

function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <ScrollToTop />
          <MainLayout>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/ryad" element={<RyadPage />} />
                <Route path="/imad" element={<ImadPage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </MainLayout>
        </LanguageProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}

export default App
