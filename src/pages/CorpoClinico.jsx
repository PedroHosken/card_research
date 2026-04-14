import { FiUser, FiMail } from 'react-icons/fi'
import { teamMembers } from '../data/articles'
import './Pages.css'

export default function CorpoClinico() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__bg" />
        <div className="container page-hero__content">
          <span className="hero__label">Nossa Equipe</span>
          <h1 className="page-hero__title">Corpo Clínico</h1>
          <p className="page-hero__subtitle">
            Nosso time é composto por profissionais com conhecimentos e especialidades diferentes,
            todos unidos pelo propósito de transformar a saúde.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-card__avatar">
                  <FiUser />
                </div>
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p className="team-card__bio">{member.bio}</p>
                <button className="team-card__contact">
                  <FiMail /> Contato
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
