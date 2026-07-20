import { useEffect, useState } from 'react'
import HomePage from './pages/HomePage'
import ContactUsPage from './pages/ContactUsPage'
import AboutUsPage from './pages/AboutUsPage'
import './App.css'

function getPage(pathname) {
  const path = pathname.replace(/\/$/, '') || '/'
  if (path === '/contact' || path === '/contact-us' || path === '/support') return 'contact'
  if (path === '/about' || path === '/about-us') return 'about'
  return 'home'
}

function App() {
  const [page, setPage] = useState(() => getPage(window.location.pathname))

  useEffect(() => {
    const onNavigate = () => setPage(getPage(window.location.pathname))
    window.addEventListener('popstate', onNavigate)
    return () => window.removeEventListener('popstate', onNavigate)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  if (page === 'contact') return <ContactUsPage />
  if (page === 'about') return <AboutUsPage />
  return <HomePage />
}

export default App
