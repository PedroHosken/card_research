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
  FiStar,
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
import { FaWhatsapp, FaQuoteLeft } from 'react-icons/fa'
import { testimonials } from '../data/articles'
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
  { value: site.yearsActive, label: 'Anos de pesquisa clínica', icon: <FiActivity /> },
  { value: '2022', label: 'Prêmio David Sackett', icon: <FiAward /> },
  { value: '10k+', label: 'Pacientes em estudos', icon: <FiUsers /> },
  { value: '6+', label: 'Publicações no NEJM e Lancet', icon: <FiFileText /> },
]

const benefits = [
  {
    icon: <FiHeart />,
    title: 'Acompanhamento Cardiológico',
    desc: 'Equipe especializada acompanha de perto a saúde do coração durante todo o estudo.',
    color: '#ef4444',
  },
  {
    icon: <FiDollarSign />,
    title: 'Sem Nenhum Custo',
    desc: 'Exames, consultas e medicamentos do estudo são totalmente gratuitos para o participante.',
    color: '#10b981',
  },
  {
    icon: <FiShield />,
    title: 'Segurança e Ética',
    desc: 'Estudos aprovados por Comitês de Ética e órgãos regulatórios, com rigor científico.',
    color: '#2a9fd6',
  },
  {
    icon: <FiUsers />,
    title: 'Contribua para a Ciência',
    desc: 'Sua participação ajuda a desenvolver novos tratamentos e a salvar vidas no mundo todo.',
    color: '#8b5cf6',
  },
]

const steps = [
  {
    icon: <FiClipboard />,
    step: '01',
    title: 'Indique ou cadastre-se',
    desc: 'Entre em contato pelo WhatsApp, telefone ou formulário com os dados básicos do paciente.',
  },
  {
    icon: <FiUserCheck />,
    step: '02',
    title: 'Avaliação Médica',
    desc: 'Nossa equipe avalia o perfil e verifica se existe um protocolo de pesquisa adequado.',
  },
  {
    icon: <FiCalendar />,
    step: '03',
    title: 'Início do Estudo',
    desc: 'Após aprovação, começa o acompanhamento médico completo e gratuito.',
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
              Cuidamos do seu coração através da <strong>ciência</strong>, do{' '}
              <strong>cuidado</strong> e da <strong>esperança</strong>. Há mais de 20 anos a
              CardioLab acompanha pacientes com doenças cardiovasculares e outras condições
              clínicas, com a equipe do Dr. Gilmar Reis. Identifique-se e fale com a gente.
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
              <span>100% gratuito · participação voluntária · acompanhamento médico</span>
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
              <p>
                Líder da equipe e do TOGETHER Trial — primeiro brasileiro a receber o prêmio
                David Sackett, o "Nobel" dos ensaios clínicos.
              </p>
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

      {/* Conditions — foco da indicação */}
      <section className="section conditions">
        <div className="container">
          <div className="conditions__header text-center">
            <span className="section-label" style={{ justifyContent: 'center' }}>Você se identifica?</span>
            <h2 className="section-title">Algum destes sinais faz parte da sua vida?</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Se você — ou alguém que você conhece — convive com alguma destas condições,
              a nossa equipe pode ajudar. Veja se você se identifica:
            </p>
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
            <p>Se você se identificou com algum desses sinais, <strong>entre em contato conosco</strong> — é simples e gratuito.</p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn--lg">
              Quero falar com a equipe <FiArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section benefits section--alt">
        <div className="container">
          <div className="benefits__header text-center">
            <span className="section-label" style={{ justifyContent: 'center' }}>Por que a CardioLab?</span>
            <h2 className="section-title">O que você recebe ao nos procurar</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Quem é acompanhado pela nossa equipe recebe cuidado médico de alto nível, sem custo,
              e contribui diretamente para avanços na saúde de milhões de pessoas.
            </p>
          </div>
          <div className="benefits__grid">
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
            <h2 className="section-title">3 Passos Simples</h2>
            <p className="section-subtitle" style={{ margin: '0 auto 56px' }}>
              O processo é simples, rápido e totalmente gratuito.
            </p>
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
          <div className="how-it-works__cta text-center">
            <Link to="/participe" className="btn btn-primary btn--lg">
              Cadastre-se Agora <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <div className="text-center">
            <span className="section-label" style={{ justifyContent: 'center' }}>Depoimentos</span>
            <h2 className="section-title">O que Dizem Nossos Participantes</h2>
          </div>
          <div className="testimonials__grid">
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card fade-in">
                <FaQuoteLeft className="testimonial-card__quote" />
                <p className="testimonial-card__text">{t.text}</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{t.name.charAt(0)}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.age} anos • {t.study}</span>
                  </div>
                </div>
                <div className="testimonial-card__stars">
                  {[...Array(5)].map((_, i) => <FiStar key={i} />)}
                </div>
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
                  Primeiro grupo brasileiro a receber o prêmio mais importante da Medicina Baseada
                  em Evidências — o "Nobel" dos ensaios clínicos. Suas informações estão nas
                  melhores mãos.
                </p>
              </div>
            </div>
            <div className="trust-banner__journals">
              <span>Publicados em:</span>
              <div className="trust-banner__badges">
                <span className="trust-badge">NEJM</span>
                <span className="trust-badge">The Lancet</span>
                <span className="trust-badge">Gates Research</span>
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
              <p className="home-contact__lead">
                Nossa equipe poderá verificar se existe algum protocolo de pesquisa adequado ao
                perfil do paciente. A participação é sempre voluntária e cada caso é cuidadosamente
                avaliado pela equipe médica.
              </p>

              <div className="home-contact__items">
                <a className="home-contact__item" href={contact.phoneMobileHref}>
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
              <h3>Sua indicação pode transformar a vida de alguém</h3>
              <p>
                Conhece alguém com problemas cardíacos, diabetes, colesterol elevado ou histórico
                de infarto? Fale com a gente — é rápido e gratuito.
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
