import { useCallback, useEffect, useState } from 'react'
import HomePage from './pages/HomePage'
import ContactUsPage from './pages/ContactUsPage'
import AboutUsPage from './pages/AboutUsPage'
import ProductsPage from './pages/ProductsPage'
import SaffairIntro from './components/SaffairIntro'
import './App.css'

function getPage(pathname) {
  const path = pathname.replace(/\/$/, '') || '/'
  if (path === '/contact' || path === '/contact-us' || path === '/support') return 'contact'
  if (path === '/about' || path === '/about-us') return 'about'
  if (path === '/products' || path === '/product') return 'products'
  return 'home'
}

function App() {
  const [page, setPage] = useState(() => getPage(window.location.pathname))
  const [siteReady, setSiteReady] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const handleIntroFinish = useCallback(() => {
    setSiteReady(true)
  }, [])

  useEffect(() => {
    const onNavigate = () => setPage(getPage(window.location.pathname))
    window.addEventListener('popstate', onNavigate)
    return () => window.removeEventListener('popstate', onNavigate)
  }, [])

  useEffect(() => {
    if (siteReady) window.scrollTo(0, 0)
  }, [page, siteReady])

  return (
    <>
      <SaffairIntro onFinish={handleIntroFinish} />
      {siteReady ? (
        page === 'contact' ? (
          <ContactUsPage />
        ) : page === 'about' ? (
          <AboutUsPage />
        ) : page === 'products' ? (
          <ProductsPage />
        ) : (
          <HomePage />
        )
      ) : null}
    </>
  )
}

export default App
