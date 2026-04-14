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
} from 'react-icons/fi'
import { FaWhatsapp, FaQuoteLeft } from 'react-icons/fa'
import { openStudies, testimonials, togetherArticles } from '../data/articles'
import './Home.css'

const WHATSAPP_LINK =
  'https://wa.me/5531997805010?text=' +
  encodeURIComponent('Olá! Tenho interesse em participar de uma pesquisa clínica da CardResearch.')

const stats = [
  { value: '6+', label: 'Publicações em revistas top', icon: <FiFileText /> },
  { value: '2022', label: 'Prêmio David Sackett', icon: <FiAward /> },
  { value: '10k+', label: 'Pacientes em estudos', icon: <FiActivity /> },
  { value: '1º', label: 'Grupo brasileiro premiado', icon: <FiAward /> },
]

const benefits = [
  {
    icon: <FiHeart />,
    title: 'Acesso a Tratamentos Inovadores',
    desc: 'Tenha acesso a medicamentos e terapias de ponta antes de estarem disponíveis no mercado.',
    color: '#ef4444',
  },
  {
    icon: <FiDollarSign />,
    title: 'Sem Nenhum Custo',
    desc: 'Todos os exames, consultas e medicamentos do estudo são totalmente gratuitos para o participante.',
    color: '#10b981',
  },
  {
    icon: <FiShield />,
    title: 'Acompanhamento Médico Premium',
    desc: 'Equipe médica especializada acompanha sua saúde de perto durante todo o estudo.',
    color: '#2d8cf0',
  },
  {
    icon: <FiUsers />,
    title: 'Contribua para a Ciência',
    desc: 'Ajude milhares de pessoas ao contribuir para descobertas que mudam a medicina mundial.',
    color: '#8b5cf6',
  },
]

const steps = [
  {
    icon: <FiClipboard />,
    step: '01',
    title: 'Cadastre-se',
    desc: 'Preencha o formulário ou entre em contato pelo WhatsApp com seus dados básicos.',
  },
  {
    icon: <FiUserCheck />,
    step: '02',
    title: 'Avaliação Médica',
    desc: 'Nossa equipe avalia seu perfil e verifica se você se enquadra nos critérios do estudo.',
  },
  {
    icon: <FiCalendar />,
    step: '03',
    title: 'Início do Estudo',
    desc: 'Após aprovação, você começa a participar com acompanhamento médico completo e gratuito.',
  },
]

function JournalBadge({ name }) {
  const colors = {
    'New England Journal of Medicine': { bg: '#dc262615', text: '#dc2626' },
    'The Lancet': { bg: '#2d8cf015', text: '#2d8cf0' },
    'Gates Open Research': { bg: '#10b98115', text: '#10b981' },
  }
  const c = colors[name] || { bg: '#5a657815', text: '#5a6578' }
  return (
    <span className="journal-badge" style={{ background: c.bg, color: c.text }}>
      {name}
    </span>
  )
}

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__content container">
          <div className="hero__text">
            <span className="hero__label">Pesquisas Clínicas com Vagas Abertas</span>
            <h1 className="hero__title">
              Participe de pesquisas que{' '}
              <span className="hero__highlight">salvam vidas</span>
            </h1>
            <p className="hero__subtitle">
              A CardResearch conduz estudos clínicos de alto impacto publicados no NEJM e Lancet.
              Participe gratuitamente e tenha acesso a tratamentos inovadores com acompanhamento
              médico de excelência.
            </p>
            <div className="hero__actions">
              <Link to="/participe" className="btn btn-primary btn--lg">
                Quero Participar <FiArrowRight />
              </Link>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
            <div className="hero__trust">
              <FiCheckCircle />
              <span>100% gratuito — Acompanhamento médico completo</span>
            </div>
          </div>

          <div className="hero__award">
            <div className="hero__award-card">
              <div className="hero__award-pulse" />
              <span className="hero__award-badge">Recrutando Agora</span>
              <h3>Pesquisas com Vagas Abertas</h3>
              <p>
                Temos estudos recrutando pacientes em diversas áreas. Consulte os critérios e
                inscreva-se gratuitamente.
              </p>
              <Link to="/pesquisas" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Ver Pesquisas <FiArrowRight />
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

      {/* Benefits */}
      <section className="section benefits">
        <div className="container">
          <div className="benefits__header">
            <span className="section-label">Por que Participar?</span>
            <h2 className="section-title">Benefícios para Você</h2>
            <p className="section-subtitle">
              Ao participar de uma pesquisa clínica, você recebe cuidado médico de alto nível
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
            <h2 className="section-title" style={{ textAlign: 'center' }}>3 Passos para Participar</h2>
            <p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto 60px' }}>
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

      {/* Open Studies */}
      <section className="section open-studies">
        <div className="container">
          <span className="section-label">Pesquisas Abertas</span>
          <h2 className="section-title">Estudos Recrutando Pacientes</h2>
          <p className="section-subtitle" style={{ marginBottom: 48 }}>
            Veja as pesquisas com vagas abertas e verifique se você se enquadra nos critérios.
          </p>
          <div className="studies__grid">
            {openStudies.map((study) => (
              <div key={study.id} className="study-card fade-in">
                <div className="study-card__top">
                  <span className="study-card__area">{study.area}</span>
                  <span className="study-card__status">{study.status}</span>
                </div>
                <h3 className="study-card__title">{study.title}</h3>
                <p className="study-card__desc">{study.description}</p>
                <div className="study-card__criteria">
                  <strong>Critérios principais:</strong>
                  <ul>
                    {study.criteria.map((c, i) => (
                      <li key={i}><FiCheckCircle /> {c}</li>
                    ))}
                  </ul>
                </div>
                <div className="study-card__footer">
                  <span className="study-card__spots">{study.spots}</span>
                  <Link to="/participe" className="btn btn-primary btn--sm">
                    Quero Participar <FiArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <div className="text-center">
            <span className="section-label" style={{ justifyContent: 'center' }}>Depoimentos</span>
            <h2 className="section-title" style={{ textAlign: 'center' }}>O que Dizem Nossos Participantes</h2>
          </div>
          <div className="testimonials__grid">
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card fade-in">
                <FaQuoteLeft className="testimonial-card__quote" />
                <p className="testimonial-card__text">{t.text}</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">
                    {t.name.charAt(0)}
                  </div>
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
                  em Evidências — o "Nobel" dos ensaios clínicos. Suas informações estão nas melhores mãos.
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

      {/* Publications (compact) */}
      <section className="section together">
        <div className="container">
          <div className="together__header">
            <span className="section-label">Credibilidade</span>
            <h2 className="section-title">Publicações em Revistas de Alto Impacto</h2>
            <p className="section-subtitle">
              Nossos resultados são publicados nas revistas científicas mais prestigiadas do mundo.
              Você está em boas mãos.
            </p>
          </div>
          <div className="together__grid">
            {togetherArticles.slice(0, 3).map((article) => (
              <article key={article.id} className="article-card">
                <div className="article-card__top">
                  <JournalBadge name={article.journal} />
                  <span className="article-card__tag">{article.tag}</span>
                </div>
                <h3 className="article-card__title">{article.title}</h3>
                <p className="article-card__desc">{article.description}</p>
                <div className="article-card__footer">
                  <span className="article-card__year">{article.year}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <h2 className="final-cta__title">Pronto para participar?</h2>
          <p className="final-cta__desc">
            Inscreva-se agora em uma de nossas pesquisas clínicas. É gratuito, seguro e você
            estará contribuindo para a ciência que salva vidas.
          </p>
          <div className="final-cta__actions">
            <Link to="/participe" className="btn btn-primary btn--lg">
              Quero Participar <FiArrowRight />
            </Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <FaWhatsapp /> Falar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
