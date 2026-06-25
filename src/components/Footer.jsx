import { Link } from 'react-router-dom'
import { FiInstagram, FiMail, FiMapPin, FiPhone, FiClock } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import Logo from './Logo'
import { contact, whatsappLink } from '../data/site'
import './Footer.css'

const WHATSAPP_LINK = whatsappLink('Olá! Gostaria de mais informações sobre as pesquisas da CardioLab.')

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo size={44} variant="light" />
            <p className="footer__desc">
              Centro de pesquisa clínica e cardiologia liderado pelo Dr. Gilmar Reis. Há mais de
              20 anos transformando vidas através da ciência, do cuidado e da esperança.
            </p>
            <div className="footer__socials">
              <a href={contact.instagramLabUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram @cardiolab_bh">
                <FiInstagram />
              </a>
              <a href={contact.instagramDoctorUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram @drgilmarreis">
                <FiInstagram />
              </a>
              <a href={contact.emailHref} aria-label="Email">
                <FiMail />
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Navegação</h4>
            <Link to="/">Início</Link>
            <Link to="/sobre">Sobre</Link>
            <Link to="/corpo-clinico">Equipe</Link>
            <Link to="/participe">Contato</Link>
          </div>

          <div className="footer__col">
            <h4>Atendimento</h4>
            <Link to="/participe">Entrar em Contato</Link>
            <Link to="/sobre">Credibilidade e Prêmios</Link>
            <Link to="/corpo-clinico">Conheça a Equipe</Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>

          <div className="footer__col">
            <h4>Contato</h4>
            <div className="footer__contact-item">
              <FiMapPin size={16} />
              <span>{contact.addressFull}</span>
            </div>
            <div className="footer__contact-item">
              <FiPhone size={16} />
              <span>{contact.phoneFixed} · {contact.phoneMobile}</span>
            </div>
            <div className="footer__contact-item">
              <FiMail size={16} />
              <span>{contact.email}</span>
            </div>
            <div className="footer__contact-item">
              <FiClock size={16} />
              <span>{contact.hours}</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} CardioLab — Pesquisa Clínica e Cardiologia · Dr. Gilmar Reis e Equipe. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
