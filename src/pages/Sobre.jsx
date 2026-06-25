import { Link } from 'react-router-dom'
import { FiAward, FiTarget, FiGlobe, FiHeart, FiArrowRight } from 'react-icons/fi'
import Photo from '../components/Photo'
import './Pages.css'

const values = [
  {
    icon: <FiTarget />,
    title: 'Rigor Científico',
    desc: 'Conduzimos ensaios clínicos randomizados seguindo os mais altos padrões metodológicos.',
  },
  {
    icon: <FiGlobe />,
    title: 'Impacto Global',
    desc: 'Nossas pesquisas influenciam políticas de saúde pública em todo o mundo.',
  },
  {
    icon: <FiHeart />,
    title: 'Compromisso com a Vida',
    desc: 'Cada estudo é motivado pelo desejo de salvar vidas e melhorar a saúde das pessoas.',
  },
  {
    icon: <FiAward />,
    title: 'Excelência Reconhecida',
    desc: 'Premiados com o David Sackett Award, o mais importante prêmio da Medicina Baseada em Evidências.',
  },
]

const timeline = [
  { year: '2020', event: 'Início do TOGETHER Trial para avaliar tratamentos para COVID-19.' },
  { year: '2021', event: 'Publicação dos primeiros resultados em revistas de alto impacto (NEJM, Lancet).' },
  { year: '2022', event: 'Conquista do Prêmio David Sackett — primeiro grupo brasileiro premiado.' },
  { year: '2023', event: 'Continuidade das pesquisas com novos estudos em doenças cardiovasculares.' },
  { year: '2024', event: 'Expansão da equipe e novos ensaios clínicos em andamento.' },
]

export default function Sobre() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__bg" />
        <div className="container page-hero__content">
          <span className="hero__label">Quem Somos</span>
          <h1 className="page-hero__title">Sobre a CardioLab</h1>
          <p className="page-hero__subtitle">
            Um grupo de pesquisa clínica dedicado a transformar a saúde pública no Brasil e no
            mundo, através de ensaios clínicos rigorosos e publicações de alto impacto.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="page-intro">
            <div className="page-intro__text">
              <span className="section-label">Nossa Missão</span>
              <h2 className="section-title">Ciência que Transforma Vidas</h2>
              <p>
                A CardioLab é um grupo de pesquisa clínica sediado em Belo Horizonte, Minas
                Gerais, que atua há <strong>mais de 20 anos</strong> contribuindo para estudos
                nacionais e internacionais que auxiliam no desenvolvimento de novos tratamentos e
                avanços na medicina.
              </p>
              <p>
                Liderada pelo <strong>Dr. Gilmar Reis</strong>, cardiologista e pesquisador
                clínico, a equipe realiza o acompanhamento de pacientes com doenças
                cardiovasculares e outras condições clínicas, sempre seguindo rigorosos critérios
                éticos e científicos aprovados pelos órgãos regulatórios.
              </p>
              <p>
                Com o lema <strong>"qui immutat scientia"</strong> (aquele que transforma pela
                ciência), atuamos na vanguarda da pesquisa médica, com estudos publicados nas
                revistas mais prestigiadas do mundo, incluindo o New England Journal of Medicine e
                The Lancet.
              </p>
              <p>
                Nosso trabalho com o TOGETHER Trial posicionou o Brasil como referência mundial em
                ensaios clínicos de plataforma adaptativa.
              </p>
            </div>
            <div className="page-intro__side">
              <div className="about-photo">
                <Photo src="/images/equipe.jpg" alt="Equipe CardioLab" initials="CR" />
              </div>
              <div className="about-highlight-card">
                <FiAward className="about-highlight-card__icon" />
                <h3>David Sackett Award</h3>
                <p>
                  Reconhecimento como grupo de pesquisa mais importante do ano de 2021. Premiação
                  em 2022. O equivalente ao "Nobel" dos ensaios clínicos.
                </p>
                <span className="about-highlight-card__badge">1º Grupo Brasileiro</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Nossos Pilares</span>
            <h2 className="section-title" style={{ textAlign: 'center' }}>Valores que nos guiam</h2>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <span className="value-card__icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-label">Trajetória</span>
          <h2 className="section-title">Nossa Linha do Tempo</h2>
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className="timeline__item">
                <span className="timeline__year">{item.year}</span>
                <div className="timeline__dot" />
                <p className="timeline__event">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Conheça nosso Corpo Clínico</h2>
          <p>Descubra os profissionais que fazem a CardioLab acontecer.</p>
          <Link to="/corpo-clinico" className="btn btn-primary">
            Corpo Clínico <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  )
}
