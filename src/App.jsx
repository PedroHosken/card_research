import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Pesquisas from './pages/Pesquisas'
import CorpoClinico from './pages/CorpoClinico'
import Participe from './pages/Participe'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const observe = () => {
      document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    }
    observe()
    const interval = setInterval(observe, 1000)
    return () => {
      observer.disconnect()
      clearInterval(interval)
    }
  }, [])

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/pesquisas" element={<Pesquisas />} />
          <Route path="/corpo-clinico" element={<CorpoClinico />} />
          <Route path="/participe" element={<Participe />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
