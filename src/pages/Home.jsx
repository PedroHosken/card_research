import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiShield,
  FiHeart,
  FiDollarSign,
  FiUsers,
  FiAward,
  FiFileText,
  FiActivity,
  FiCheckCircle,
  FiChevronRight,
  FiClipboard,
  FiUserCheck,
  FiCalendar,
  FiAlertTriangle,
  FiDroplet,
  FiThermometer,
  FiTrendingUp,
  FiPhone,
  FiMail,
  FiMapPin,
  FiInstagram,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { contact, conditions, site, whatsappLink } from '../data/site'
import Photo from '../components/Photo'
import './Home.css'

const WHATSAPP_LINK = whatsappLink(
  'Olá! Preciso de acompanhamento cardiológico e gostaria de falar com a equipe da CardioLab.'
)

const conditionIcons = {
  heart: <FiHeart />,
  activity: <FiActivity />,
  alert: <FiAlertTriangle />,
  droplet: <FiDroplet />,
  thermometer: <FiThermometer />,
  scale: <FiTrendingUp />,
}

const stats = [
  { value: site.yearsActive, label: 'Anos de experiência', icon: <FiActivity /> },
  { value: '2022', label: 'Prêmio David Sackett', icon: <FiAward /> },
  { value: '10k+', label: 'Pacientes acompanhados', icon: <FiUsers /> },
  { value: '6+', label: 'Publicações NEJM e Lancet', icon: <FiFileText /> },
]

const benefits = [
  {
    icon: <FiHeart />,
    title: 'Acompanhamento Cardiológico',
    desc: 'Equipe especializada cuidando de perto da saúde do seu coração.',
    color: '#ef4444',
  },
  {
    icon: <FiDollarSign />,
    title: 'Sem Nenhum Custo',
    desc: 'Exames, consultas e medicamentos totalmente gratuitos.',
    color: '#10b981',
  },
  {
    icon: <FiShield />,
    title: 'Segurança e Ética',
    desc: 'Protocolos aprovados por Comitês de Ética e órgãos regulatórios.',
    color: '#2a9fd6',
  },
]

const steps = [
  {
    icon: <FiClipboard />,
    step: '01',
    title: 'Entre em contato',
    desc: 'Pelo WhatsApp, telefone ou formulário — leva menos de um minuto.',
  },
  {
    icon: <FiUserCheck />,
    step: '02',
    title: 'Avaliação médica',
    desc: 'Nossa equipe verifica se existe um protocolo adequado ao seu perfil.',
  },
  {
    icon: <FiCalendar />,
    step: '03',
    title: 'Início do acompanhamento',
    desc: 'Acompanhamento médico completo e gratuito com a nossa equipe.',
  },
]

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__content container">
          <div className="hero__text">
            <span className="hero__label">{site.tagline}</span>
            <h1 className="hero__title">
              Você ou alguém próximo precisa de{' '}
              <span className="hero__highlight">acompanhamento cardiológico?</span>
            </h1>
            <p className="hero__subtitle">
              Há mais de 20 anos a CardioLab, liderada pelo Dr. Gilmar Reis, cuida de pacientes
              com doenças cardiovasculares — com ciência, cuidado e esperança.
            </p>
            <div className="hero__actions">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn--lg">
                <FaWhatsapp /> Falar no WhatsApp
              </a>
              <Link to="/participe" className="btn btn-primary btn--lg">
                Entrar em contato <FiArrowRight />
              </Link>
            </div>
            <div className="hero__trust">
              <FiCheckCircle />
              <span>100% gratuito · participação voluntária</span>
            </div>
          </div>

          <div className="hero__award">
            <div className="hero__award-card">
              <div className="hero__doctor-photo">
                <Photo src="/images/dr-gilmar.jpg" alt="Dr. Gilmar Reis" initials="GR" />
                <span className="hero__award-badge">Pesquisador responsável</span>
              </div>
              <h3>{site.lead}</h3>
              <p className="hero__doctor-role">{site.leadRole}</p>
              <Link to="/corpo-clinico" className="btn btn-primary" style={{ width: '100%' }}>
                Conheça a equipe <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>

        <div className="hero__stats container">
          {stats.map((s, i) => (
            <div key={i} className="hero__stat">
              <span className="hero__stat-icon">{s.icon}</span>
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Conditions — identificação */}
      <section className="section conditions">
        <div className="container">
          <div className="conditions__header text-center">
            <span className="section-label" style={{ justifyContent: 'center' }}>Você se identifica?</span>
            <h2 className="section-title">Algum destes sinais faz parte da sua vida?</h2>
          </div>
          <div className="conditions__grid">
            {conditions.map((c, i) => (
              <div key={i} className="condition-card fade-in">
                <span className="condition-card__icon">{conditionIcons[c.icon]}</span>
                <span className="condition-card__label">{c.label}</span>
              </div>
            ))}
          </div>
          <div className="conditions__cta">
            <p>Se identificou? <strong>Fale com a gente</strong> — é simples e gratuito.</p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn--lg">
              <FaWhatsapp /> Quero falar com a equipe
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section benefits section--alt">
        <div className="container">
          <div className="benefits__header text-center">
            <span className="section-label" style={{ justifyContent: 'center' }}>Por que a CardioLab?</span>
            <h2 className="section-title">O que você recebe</h2>
          </div>
          <div className="benefits__grid benefits__grid--3">
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card fade-in">
                <span className="benefit-card__icon" style={{ color: b.color, background: `${b.color}12` }}>
                  {b.icon}
                </span>
                <h3 className="benefit-card__title">{b.title}</h3>
                <p className="benefit-card__desc">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="section how-it-works">
        <div className="container">
          <div className="text-center">
            <span className="section-label" style={{ justifyContent: 'center' }}>Como Funciona</span>
            <h2 className="section-title" style={{ marginBottom: 56 }}>3 passos simples</h2>
          </div>
          <div className="steps__grid">
            {steps.map((s, i) => (
              <div key={i} className="step-card fade-in">
                <span className="step-card__number">{s.step}</span>
                <span className="step-card__icon">{s.icon}</span>
                <h3 className="step-card__title">{s.title}</h3>
                <p className="step-card__desc">{s.desc}</p>
                {i < steps.length - 1 && <div className="step-card__arrow"><FiChevronRight /></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Credibility */}
      <section className="trust-banner">
        <div className="container">
          <div className="trust-banner__inner">
            <div className="trust-banner__content">
              <FiAward className="trust-banner__icon" />
              <div>
                <h2 className="trust-banner__title">Prêmio David Sackett 2022</h2>
                <p className="trust-banner__desc">
                  Primeiro grupo brasileiro a receber o "Nobel" dos ensaios clínicos.
                  Você está nas melhores mãos.
                </p>
              </div>
            </div>
            <div className="trust-banner__journals">
              <span>Publicados em:</span>
              <div className="trust-banner__badges">
                <span className="trust-badge">NEJM</span>
                <span className="trust-badge">The Lancet</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section className="section home-contact" id="contato">
        <div className="container">
          <div className="home-contact__grid">
            <div className="home-contact__info">
              <span className="section-label">Entre em Contato</span>
              <h2 className="section-title">Fale com a nossa equipe</h2>

              <div className="home-contact__items">
                <a className="home-contact__item" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <span className="home-contact__icon"><FaWhatsapp /></span>
                  <span>
                    <strong>WhatsApp</strong>
                    {contact.phoneMobile}
                  </span>
                </a>
                <a className="home-contact__item" href={contact.phoneFixedHref}>
                  <span className="home-contact__icon"><FiPhone /></span>
                  <span>
                    <strong>Telefone</strong>
                    {contact.phoneFixed}
                  </span>
                </a>
                <a className="home-contact__item" href={contact.emailHref}>
                  <span className="home-contact__icon"><FiMail /></span>
                  <span>
                    <strong>E-mail</strong>
                    {contact.email}
                  </span>
                </a>
                <div className="home-contact__item">
                  <span className="home-contact__icon"><FiMapPin /></span>
                  <span>
                    <strong>Endereço</strong>
                    {contact.address}
                  </span>
                </div>
              </div>

              <div className="home-contact__socials">
                <span>Siga nas redes:</span>
                <a href={contact.instagramLabUrl} target="_blank" rel="noopener noreferrer">
                  <FiInstagram /> @{contact.instagramLab}
                </a>
                <a href={contact.instagramDoctorUrl} target="_blank" rel="noopener noreferrer">
                  <FiInstagram /> @{contact.instagramDoctor}
                </a>
              </div>
            </div>

            <div className="home-contact__cta-card">
              <FiHeart className="home-contact__cta-icon" />
              <h3>Cuide de quem você ama — e de você</h3>
              <p>
                Fale com a gente hoje. É rápido, gratuito e pode transformar a vida de alguém.
              </p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn--lg" style={{ width: '100%' }}>
                <FaWhatsapp /> Falar no WhatsApp
              </a>
              <Link to="/participe" className="btn btn-outline" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
                Preencher formulário
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
