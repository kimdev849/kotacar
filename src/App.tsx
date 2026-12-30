import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import BackToTop from './components/BackToTop'
import Legal from './pages/Legal'
import Privacy from './pages/Privacy'

function ScrollToHash() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
      }
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <BackToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mentions-legales" element={<Legal />} />
        <Route path="/politique-confidentialite" element={<Privacy />} />
      </Routes>
    </BrowserRouter>
  )
}