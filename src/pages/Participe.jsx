import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiSend,
  FiMapPin,
  FiMail,
  FiPhone,
  FiClock,
  FiCheckCircle,
  FiShield,
  FiHeart,
  FiDollarSign,
  FiArrowRight,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { openStudies } from '../data/articles'
import './Pages.css'

const WHATSAPP_LINK =
  'https://wa.me/5531997805010?text=' +
  encodeURIComponent('Olá! Tenho interesse em participar de uma pesquisa clínica da CardResearch.')

const faqs = [
  {
    q: 'Quanto custa participar?',
    a: 'Nada. Todos os exames, consultas e medicamentos do estudo são 100% gratuitos para o participante.',
  },
  {
    q: 'É seguro participar de uma pesquisa clínica?',
    a: 'Sim. Todos os nossos estudos são aprovados por Comitês de Ética e seguem rigorosos protocolos internacionais de segurança.',
  },
  {
    q: 'Posso desistir a qualquer momento?',
    a: 'Sim, a participação é totalmente voluntária. Você pode sair do estudo a qualquer momento, sem prejuízo ao seu tratamento.',
  },
  {
    q: 'Preciso de plano de saúde?',
    a: 'Não. Qualquer pessoa que atenda aos critérios do estudo pode participar, independentemente de ter plano de saúde.',
  },
  {
    q: 'Como sei se me enquadro em alguma pesquisa?',
    a: 'Entre em contato pelo formulário ou WhatsApp. Nossa equipe avaliará seu perfil e indicará as pesquisas disponíveis para você.',
  },
]

export default function Participe() {
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page">
      <section className="page-hero page-hero--green">
        <div className="page-hero__bg page-hero__bg--green" />
        <div className="container page-hero__content">
          <span className="hero__label">Vagas Abertas</span>
          <h1 className="page-hero__title">Participe de Nossas Pesquisas</h1>
          <p className="page-hero__subtitle">
            Inscreva-se gratuitamente para participar de ensaios clínicos de ponta. Tenha acesso a
            tratamentos inovadores e acompanhamento médico completo.
          </p>
          <div className="page-hero__badges">
            <span className="page-hero__badge"><FiDollarSign /> 100% Gratuito</span>
            <span className="page-hero__badge"><FiShield /> Seguro e Aprovado</span>
            <span className="page-hero__badge"><FiHeart /> Acompanhamento Médico</span>
          </div>
        </div>
      </section>

      {/* Form + Contact */}
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info">
              <span className="section-label">Inscrição</span>
              <h2 className="section-title">Cadastre-se Agora</h2>
              <p className="contact-info__desc">
                Preencha seus dados e nossa equipe entrará em contato para verificar em qual
                pesquisa você pode participar. O processo é simples e rápido.
              </p>

              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="participe-whatsapp">
                <FaWhatsapp className="participe-whatsapp__icon" />
                <div>
                  <strong>Prefere WhatsApp?</strong>
                  <span>Fale diretamente com nossa equipe</span>
                </div>
                <FiArrowRight />
              </a>

              <div className="contact-info__items">
                <div className="contact-info__item">
                  <FiMapPin />
                  <div>
                    <strong>Endereço</strong>
                    <p>Rua dos Otoni, 735 - 10º andar, Salas 1005 & 1006 - Santa Efigênia, Belo Horizonte - MG, 30150-274</p>
                  </div>
                </div>
                <div className="contact-info__item">
                  <FiPhone />
                  <div>
                    <strong>Telefone / WhatsApp</strong>
                    <p>(31) 99780-5010</p>
                  </div>
                </div>
                <div className="contact-info__item">
                  <FiMail />
                  <div>
                    <strong>Email</strong>
                    <p>contato@cardresearch.org</p>
                  </div>
                </div>
                <div className="contact-info__item">
                  <FiClock />
                  <div>
                    <strong>Horário de Funcionamento</strong>
                    <p>Seg a Sex: 07:00 – 18:00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              {submitted ? (
                <div className="contact-success">
                  <FiCheckCircle className="contact-success__icon" />
                  <h3>Cadastro realizado!</h3>
                  <p>
                    Obrigado pelo interesse. Nossa equipe analisará seu perfil e entrará em
                    contato em breve para informar sobre as pesquisas disponíveis.
                  </p>
                  <button className="btn btn-outline" onClick={() => setSubmitted(false)}>
                    Fazer outro cadastro
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <h3 className="contact-form__title">Formulário de Interesse</h3>
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="name">Nome completo *</label>
                      <input type="text" id="name" placeholder="Seu nome completo" required />
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="age">Idade *</label>
                      <input type="number" id="age" placeholder="Ex: 45" min="18" max="100" required />
                    </div>
                  </div>
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="email">Email *</label>
                      <input type="email" id="email" placeholder="seu@email.com" required />
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="phone">WhatsApp / Telefone *</label>
                      <input type="tel" id="phone" placeholder="(31) 99999-9999" required />
                    </div>
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="area">Área de interesse</label>
                    <select id="area">
                      <option value="">Não sei / Quero saber as opções</option>
                      <option value="cardiovascular">Cardiologia / Cardiovascular</option>
                      <option value="respiratorio">Doenças Respiratórias</option>
                      <option value="diabetes">Diabetes</option>
                      <option value="outro">Outra área</option>
                    </select>
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="conditions">Condições de saúde relevantes</label>
                    <textarea
                      id="conditions"
                      rows="3"
                      placeholder="Ex: hipertensão, diabetes, colesterol alto... (ajuda a identificar a pesquisa ideal para você)"
                    />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="message">Dúvidas ou observações</label>
                    <textarea id="message" rows="2" placeholder="Alguma dúvida? Escreva aqui..." />
                  </div>
                  <button type="submit" className="btn btn-primary contact-form__submit" style={{ width: '100%', justifyContent: 'center' }}>
                    Quero Participar <FiSend />
                  </button>
                  <p className="contact-form__disclaimer">
                    <FiShield /> Seus dados são sigilosos e protegidos. Usamos apenas para contato sobre as pesquisas.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Open Studies */}
      <section className="section section--alt">
        <div className="container">
          <span className="section-label">Pesquisas Disponíveis</span>
          <h2 className="section-title">Estudos com Vagas Abertas</h2>
          <div className="studies__grid" style={{ marginTop: 32 }}>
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="text-center" style={{ marginBottom: 48 }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Dúvidas</span>
            <h2 className="section-title" style={{ textAlign: 'center' }}>Perguntas Frequentes</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="faq-item__question">
                  <span>{faq.q}</span>
                  <FiArrowRight className="faq-item__arrow" />
                </div>
                {openFaq === i && <p className="faq-item__answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
