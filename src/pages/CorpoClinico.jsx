import { Link } from 'react-router-dom'
import { FiMail, FiArrowRight, FiAward } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { teamMembers } from '../data/articles'
import { contact, site, whatsappLink } from '../data/site'
import Photo from '../components/Photo'
import './Pages.css'

const WHATSAPP_LINK = whatsappLink(
  'Olá! Gostaria de falar com a equipe da CardioLab.'
)

function initials(name) {
  return name
    .replace(/^Dr\.?\s*/i, '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export default function CorpoClinico() {
  const [lead, ...others] = teamMembers

  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__bg" />
        <div className="container page-hero__content">
          <span className="hero__label">Nossa Equipe</span>
          <h1 className="page-hero__title">Corpo Clínico</h1>
          <p className="page-hero__subtitle">
            Um time multidisciplinar com conhecimentos e especialidades diferentes, unido pelo
            propósito de transformar a saúde através da pesquisa clínica.
          </p>
        </div>
      </section>

      {/* Destaque: Dr. Gilmar */}
      <section className="section">
        <div className="container">
          <div className="lead-feature">
            <div className="lead-feature__photo">
              <Photo src={lead.photo} alt={lead.name} initials={initials(lead.name)} />
            </div>
            <div className="lead-feature__text">
              <span className="section-label">Pesquisador Responsável</span>
              <h2 className="lead-feature__name">{site.lead}</h2>
              <p className="lead-feature__role">{site.leadRole}</p>
              <p className="lead-feature__bio">{lead.bio}</p>
              <div className="lead-feature__award">
                <FiAward />
                <span>Prêmio David Sackett 2022 — primeiro brasileiro premiado</span>
              </div>
              <div className="lead-feature__actions">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <FaWhatsapp /> Falar com a equipe
                </a>
                <a href={contact.instagramDoctorUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  @{contact.instagramDoctor}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner: foto da equipe */}
      <section className="section section--alt">
        <div className="container">
          <div className="team-banner">
            <Photo src="/images/equipe.jpg" alt="Equipe CardioLab reunida" initials="CR" />
            <div className="team-banner__caption">
              <h3>Uma equipe dedicada a cada paciente</h3>
              <p>
                Coordenação, pesquisadores e profissionais de saúde trabalhando juntos para
                conduzir estudos com rigor ético e científico.
              </p>
            </div>
          </div>

          <div className="team-grid">
            {others.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-card__avatar">
                  <Photo src={member.photo} alt={member.name} initials={initials(member.name)} />
                </div>
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p className="team-card__bio">{member.bio}</p>
                <a href={contact.emailHref} className="team-card__contact">
                  <FiMail /> Contato
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Quer falar com a nossa equipe?</h2>
          <p>Estamos prontos para avaliar o perfil do paciente e indicar a melhor pesquisa.</p>
          <Link to="/participe" className="btn btn-primary">
            Entrar em contato <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  )
}
