import { Link } from 'react-router-dom'
import { FiInstagram, FiLinkedin, FiMail, FiMapPin, FiPhone, FiClock } from 'react-icons/fi'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo-row">
              <span className="footer__logo">CR</span>
              <div>
                <h3 className="footer__title">CardResearch</h3>
                <p className="footer__motto">qui immutat scientia</p>
              </div>
            </div>
            <p className="footer__desc">
              Grupo de pesquisa clínica focado em ensaios clínicos randomizados de alta qualidade,
              contribuindo para a medicina baseada em evidências no Brasil e no mundo.
            </p>
            <div className="footer__socials">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="mailto:contato@cardresearch.org" aria-label="Email">
                <FiMail />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Navegação</h4>
            <Link to="/">Home</Link>
            <Link to="/sobre">Sobre</Link>
            <Link to="/pesquisas">Pesquisas Abertas</Link>
            <Link to="/corpo-clinico">Corpo Clínico</Link>
            <Link to="/participe">Participe</Link>
          </div>

          <div className="footer__col">
            <h4>Para Participantes</h4>
            <Link to="/participe">Quero Participar</Link>
            <Link to="/pesquisas">Ver Pesquisas Abertas</Link>
            <Link to="/sobre">Credibilidade e Prêmios</Link>
            <a href="https://wa.me/5531997805010" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>

          <div className="footer__col">
            <h4>Contato</h4>
            <div className="footer__contact-item">
              <FiMapPin size={16} />
              <span>Rua dos Otoni, 735 - 10º andar, Salas 1005 & 1006 - Santa Efigênia, Belo Horizonte - MG, 30150-274</span>
            </div>
            <div className="footer__contact-item">
              <FiPhone size={16} />
              <span>(31) 99780-5010</span>
            </div>
            <div className="footer__contact-item">
              <FiMail size={16} />
              <span>contato@cardresearch.org</span>
            </div>
            <div className="footer__contact-item">
              <FiClock size={16} />
              <span>Seg a Sex: 07:00 – 18:00</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} CardResearch. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
