import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import Logo from './Logo'
import { contact, whatsappLink } from '../data/site'
import './Navbar.css'

const navLinks = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'Sobre' },
  { path: '/corpo-clinico', label: 'Equipe' },
  { path: '/participe', label: 'Contato' },
]

const WHATSAPP_LINK = whatsappLink()

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  // Menu aberto: trava o scroll do body e fecha com Esc ou ao voltar pro desktop.
  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false)
    const onResize = () => window.innerWidth > 900 && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [isOpen])

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${isOpen ? 'navbar--menu-open' : ''}`}
    >
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand" aria-label="CardioLab — página inicial" onClick={closeMenu}>
          <Logo size={42} variant="light" />
        </Link>

        <nav id="primary-nav" className={`navbar__nav ${isOpen ? 'navbar__nav--open' : ''}`}>
          {navLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              onClick={closeMenu}
              className={`navbar__link ${location.pathname === path ? 'navbar__link--active' : ''}`}
            >
              {label}
            </Link>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp navbar__cta"
            onClick={closeMenu}
          >
            <FaWhatsapp /> WhatsApp
          </a>
          <a href={contact.phoneMobileHref} className="navbar__phone" onClick={closeMenu}>
            <FiPhone /> {contact.phoneMobile}
          </a>
        </nav>

        <button
          className="navbar__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          aria-controls="primary-nav"
        >
          {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>
    </header>
  )
}
