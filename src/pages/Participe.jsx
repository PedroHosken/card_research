import { useState } from 'react'
import {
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
import { contact, conditions, whatsappLink } from '../data/site'
import './Pages.css'

const WHATSAPP_LINK = whatsappLink(
  'Olá! Gostaria de falar com a equipe da CardioLab sobre acompanhamento cardiológico.'
)

const faqs = [
  {
    q: 'Quanto custa?',
    a: 'Nada. Exames, consultas e medicamentos do estudo são 100% gratuitos para o participante.',
  },
  {
    q: 'É seguro?',
    a: 'Sim. Todos os nossos estudos são aprovados por Comitês de Ética e seguem rigorosos protocolos internacionais de segurança.',
  },
  {
    q: 'Posso desistir a qualquer momento?',
    a: 'Sim, a participação é totalmente voluntária. Você pode sair a qualquer momento, sem prejuízo ao seu tratamento.',
  },
  {
    q: 'Preciso de plano de saúde?',
    a: 'Não. Qualquer pessoa que atenda aos critérios pode ser avaliada, independentemente de ter plano de saúde.',
  },
]

export default function Participe() {
  const [submitted, setSubmitted] = useState(false)
  const [sentLink, setSentLink] = useState(WHATSAPP_LINK)
  const [openFaq, setOpenFaq] = useState(null)

  // Monta a mensagem com os dados do formulário e abre o WhatsApp da equipe.
  const handleSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k) => (f.get(k) || '').toString().trim()

    const lines = [
      'Olá! Gostaria de falar sobre acompanhamento cardiológico na CardioLab.',
      '',
      `*Nome:* ${get('name')}`,
    ]
    if (get('age')) lines.push(`*Idade:* ${get('age')}`)
    lines.push(`*Telefone/WhatsApp:* ${get('phone')}`)
    if (get('email')) lines.push(`*E-mail:* ${get('email')}`)
    if (get('identify')) lines.push(`*Identifica-se com:* ${get('identify')}`)
    if (get('message')) lines.push(`*Mensagem:* ${get('message')}`)

    const url = whatsappLink(lines.join('\n'))
    setSentLink(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <div className="page">
      <section className="page-hero page-hero--green">
        <div className="page-hero__bg page-hero__bg--green" />
        <div className="container page-hero__content">
          <span className="hero__label">Fale com a gente</span>
          <h1 className="page-hero__title">Entre em Contato</h1>
          <p className="page-hero__subtitle">
            Preencha o formulário e envie direto para o nosso WhatsApp, ou fale com a equipe pelos
            canais abaixo. O atendimento é gratuito e sem compromisso.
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
              <span className="section-label">Contato</span>
              <h2 className="section-title">Como podemos ajudar?</h2>
              <p className="contact-info__desc">
                Conte um pouco sobre você ou sobre quem precisa de acompanhamento. Nossa equipe
                verifica o perfil e retorna o contato — tudo de forma simples e gratuita.
              </p>

              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="participe-whatsapp">
                <FaWhatsapp className="participe-whatsapp__icon" />
                <div>
                  <strong>Falar agora no WhatsApp</strong>
                  <span>{contact.phoneMobile}</span>
                </div>
                <FiArrowRight />
              </a>

              <div className="contact-info__items">
                <a className="contact-info__item" href={contact.phoneFixedHref}>
                  <FiPhone />
                  <div>
                    <strong>Telefone</strong>
                    <p>{contact.phoneFixed}</p>
                  </div>
                </a>
                <a className="contact-info__item" href={contact.emailHref}>
                  <FiMail />
                  <div>
                    <strong>Email</strong>
                    <p>{contact.email}</p>
                  </div>
                </a>
                <div className="contact-info__item">
                  <FiMapPin />
                  <div>
                    <strong>Endereço</strong>
                    <p>{contact.addressFull}</p>
                  </div>
                </div>
                <div className="contact-info__item">
                  <FiClock />
                  <div>
                    <strong>Horário de Funcionamento</strong>
                    <p>{contact.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              {submitted ? (
                <div className="contact-success">
                  <FaWhatsapp className="contact-success__icon" style={{ color: '#25d366' }} />
                  <h3>Quase lá!</h3>
                  <p>
                    Abrimos o WhatsApp com a sua mensagem pronta — é só tocar em enviar. Se a janela
                    não abriu automaticamente, use o botão abaixo.
                  </p>
                  <a href={sentLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ marginBottom: 12 }}>
                    <FaWhatsapp /> Abrir o WhatsApp
                  </a>
                  <button className="btn btn-outline" onClick={() => setSubmitted(false)}>
                    Preencher novamente
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <h3 className="contact-form__title">Enviar pelo WhatsApp</h3>
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="name">Nome completo *</label>
                      <input type="text" id="name" name="name" placeholder="Seu nome completo" required />
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="age">Idade</label>
                      <input type="number" id="age" name="age" placeholder="Ex: 58" min="0" max="120" />
                    </div>
                  </div>
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label htmlFor="phone">WhatsApp / Telefone *</label>
                      <input type="tel" id="phone" name="phone" placeholder="(31) 99999-9999" required />
                    </div>
                    <div className="contact-form__field">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" name="email" placeholder="seu@email.com" />
                    </div>
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="identify">Você se identifica com</label>
                    <select id="identify" name="identify" defaultValue="">
                      <option value="">Selecione (opcional)</option>
                      {conditions.map((c) => (
                        <option key={c.label} value={c.label}>{c.label}</option>
                      ))}
                      <option value="Acompanhamento cardiológico especializado">
                        Acompanhamento cardiológico especializado
                      </option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="message">Mensagem (opcional)</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      placeholder="Conte um pouco sobre você ou sobre a pessoa que precisa de acompanhamento..."
                    />
                  </div>
                  <button type="submit" className="btn btn-whatsapp contact-form__submit" style={{ width: '100%' }}>
                    <FaWhatsapp /> Enviar pelo WhatsApp
                  </button>
                  <p className="contact-form__disclaimer">
                    <FiShield /> Ao enviar, abrimos o WhatsApp com sua mensagem pronta. Seus dados são
                    sigilosos e usados apenas para contato.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt">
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
