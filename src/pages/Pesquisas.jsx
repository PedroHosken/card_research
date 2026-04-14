import { Link } from 'react-router-dom'
import { FiBookOpen, FiExternalLink, FiBarChart2, FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { togetherArticles, researchAreas, openStudies } from '../data/articles'
import './Pages.css'

const WHATSAPP_LINK =
  'https://wa.me/5531997805010?text=' +
  encodeURIComponent('Olá! Vi as pesquisas abertas da CardResearch e gostaria de saber se posso participar.')

export default function Pesquisas() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__bg" />
        <div className="container page-hero__content">
          <span className="hero__label">Pesquisas com Vagas Abertas</span>
          <h1 className="page-hero__title">Nossas Pesquisas</h1>
          <p className="page-hero__subtitle">
            Veja as pesquisas em andamento, estudos recrutando participantes e nossas publicações
            em revistas de alto impacto.
          </p>
        </div>
      </section>

      {/* Open Studies */}
      <section className="section">
        <div className="container">
          <span className="section-label">Recrutando Agora</span>
          <h2 className="section-title">Estudos com Vagas para Participantes</h2>
          <p className="section-subtitle" style={{ marginBottom: 40 }}>
            Verifique se você se enquadra nos critérios e inscreva-se gratuitamente.
          </p>
          <div className="studies__grid">
            {openStudies.map((study) => (
              <div key={study.id} className="study-card">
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
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <FaWhatsapp /> Perguntar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="section section--alt">
        <div className="container">
          <span className="section-label">Áreas de Pesquisa</span>
          <h2 className="section-title">Nossas Linhas de Investigação</h2>
          <div className="research-grid">
            {researchAreas.map((area) => (
              <div key={area.id} className="research-card">
                <div className="research-card__header">
                  <FiBarChart2 className="research-card__icon" />
                  <span className={`research-card__status research-card__status--${area.status === 'Publicado' ? 'done' : 'active'}`}>
                    {area.status}
                  </span>
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <div className="research-card__meta">
                  <span><FiBookOpen /> {area.publications} publicações</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="section">
        <div className="container">
          <span className="section-label">Credibilidade</span>
          <h2 className="section-title">Publicações de Alto Impacto</h2>
          <p className="section-subtitle" style={{ marginBottom: 48 }}>
            Nossos resultados são publicados nas melhores revistas do mundo. Você está em boas mãos.
          </p>
          <div className="publications-list">
            {togetherArticles.map((article) => (
              <div key={article.id} className="publication-item">
                <div className="publication-item__number">{String(article.id).padStart(2, '0')}</div>
                <div className="publication-item__content">
                  <span className="publication-item__journal">{article.journal}</span>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                </div>
                <div className="publication-item__year">
                  <span>{article.year}</span>
                  <FiExternalLink />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Quer participar de uma pesquisa?</h2>
          <p>Inscreva-se agora — é gratuito, seguro e você contribui para a ciência.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/participe" className="btn btn-primary">
              Quero Participar <FiArrowRight />
            </Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
