export const togetherArticles = [
  {
    id: 1,
    journal: 'New England Journal of Medicine',
    title: 'Peginterferon Lambda em COVID-19',
    description:
      'Uma única dose de peginterferon lambda resultou em uma redução significativa do risco de COVID-19. Resultados positivos da Fase 3 do estudo TOGETHER.',
    tag: 'Fase 3',
    year: 2023,
  },
  {
    id: 2,
    journal: 'The Lancet',
    title: 'Fluvoxamina reduz desfechos graves em 32%',
    description:
      'Única medicação barata no mundo com eficácia comprovada em doença precoce. Artigo publicado no Lancet.',
    tag: 'Eficácia',
    year: 2022,
  },
  {
    id: 3,
    journal: 'The Lancet',
    title: 'Metformina em COVID-19',
    description:
      'Publicação no Lancet demonstrando que a Metformina não apresentou eficácia no tratamento precoce de COVID-19.',
    tag: 'Resultado',
    year: 2022,
  },
  {
    id: 4,
    journal: 'New England Journal of Medicine',
    title: 'Ivermectina em COVID-19',
    description:
      'Publicação na NEJM demonstrando que a Ivermectina não apresentou benefício significativo no tratamento de COVID-19.',
    tag: 'Resultado',
    year: 2022,
  },
  {
    id: 5,
    journal: 'Gates Open Research',
    title: 'Protocolo TOGETHER Trial',
    description:
      'Estudo de plataforma multicêntrico, adaptativo e randomizado para avaliar medicamentos reaproveitados em pacientes ambulatoriais com COVID-19.',
    tag: 'Protocolo',
    year: 2021,
  },
]

export const openStudies = [
  {
    id: 1,
    title: 'Estudo de Prevenção Cardiovascular',
    area: 'Cardiologia',
    description:
      'Ensaio clínico para avaliar nova abordagem terapêutica na prevenção de eventos cardiovasculares em pacientes de alto risco.',
    criteria: ['Idade entre 40 e 75 anos', 'Histórico de hipertensão ou diabetes', 'Sem evento cardiovascular nos últimos 6 meses'],
    status: 'Recrutando',
    spots: 'Vagas limitadas',
  },
  {
    id: 2,
    title: 'Estudo sobre Doenças Respiratórias',
    area: 'Pneumologia',
    description:
      'Pesquisa avaliando tratamento inovador para doenças respiratórias crônicas em pacientes adultos.',
    criteria: ['Idade acima de 18 anos', 'Diagnóstico de doença respiratória crônica', 'Não fumante há pelo menos 1 ano'],
    status: 'Recrutando',
    spots: 'Vagas limitadas',
  },
  {
    id: 3,
    title: 'Estudo de Diabetes Tipo 2',
    area: 'Endocrinologia',
    description:
      'Avaliação de nova medicação para controle glicêmico em pacientes com diabetes tipo 2 não controlada.',
    criteria: ['Idade entre 30 e 70 anos', 'Diagnóstico de diabetes tipo 2', 'HbA1c entre 7.5% e 11%'],
    status: 'Recrutando',
    spots: 'Últimas vagas',
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Maria S.',
    age: 58,
    study: 'TOGETHER Trial',
    text: 'Participar da pesquisa foi uma experiência muito positiva. Me senti acolhida e bem cuidada pela equipe durante todo o processo.',
  },
  {
    id: 2,
    name: 'João P.',
    age: 65,
    study: 'Estudo Cardiovascular',
    text: 'A equipe da CardioLab é muito profissional. Tive acesso a tratamentos de ponta e acompanhamento médico de excelência, tudo sem custo.',
  },
  {
    id: 3,
    name: 'Ana L.',
    age: 42,
    study: 'TOGETHER Trial',
    text: 'Fiquei receosa no início, mas o time explicou tudo com clareza. Fico feliz de ter contribuído para a ciência e ajudado outras pessoas.',
  },
]

export const news = [
  {
    id: 1,
    title: 'Campanha vacinal para crianças contra poliomielite',
    excerpt:
      'Vacinação do público infantil menor de 5 anos contra Poliomielite (Paralisia Infantil) e ampliação da cobertura vacinal...',
    category: 'Vacinação',
    date: '2024',
  },
  {
    id: 2,
    title: 'Imunossuprimidos convocados para a 5ª dose',
    excerpt:
      'Pessoas com alto grau de imunossupressão a partir de 18 anos estão aptas a ampliarem a proteção contra Covid-19...',
    category: 'COVID-19',
    date: '2024',
  },
  {
    id: 3,
    title: 'Anvisa aprova vacina e medicamento contra Varíola dos Macacos',
    excerpt:
      'A Anvisa aprovou a liberação do uso da vacina Jynneos Imavanex e o medicamento Tecovirimati para combater a doença...',
    category: 'Regulação',
    date: '2024',
  },
]

// Para adicionar uma foto: coloque o arquivo em /public/images/ e
// preencha o campo `photo` com o caminho (ex.: '/images/gilmar-reis.jpg').
// Sem foto, é exibido um avatar com as iniciais automaticamente.
export const teamMembers = [
  {
    id: 1,
    name: 'Dr. Gilmar Reis',
    role: 'Cardiologista · Pesquisador Clínico',
    bio: 'Líder da equipe e do TOGETHER Trial. Primeiro brasileiro a receber o David Sackett Award (2022). Conduz o acompanhamento de pacientes com doenças cardiovasculares e outras condições clínicas.',
    photo: '/images/dr-gilmar.jpg',
    featured: true,
  },
  {
    id: 2,
    name: 'Equipe de Pesquisadores',
    role: 'Pesquisadores Clínicos',
    bio: 'Time multidisciplinar com experiência em ensaios clínicos randomizados de grande escala, seguindo rigorosos critérios éticos e científicos.',
    photo: '',
  },
  {
    id: 3,
    name: 'Coordenação de Pesquisa',
    role: 'Gestão e Coordenação',
    bio: 'Responsáveis pela coordenação logística, regulatória e administrativa dos estudos e pelo contato com os participantes.',
    photo: '',
  },
]

export const researchAreas = [
  {
    id: 1,
    title: 'TOGETHER Trial',
    description: 'Ensaio clínico randomizado avaliando tratamentos para COVID-19 em pacientes ambulatoriais.',
    status: 'Publicado',
    publications: 6,
  },
  {
    id: 2,
    title: 'Doenças Cardiovasculares',
    description: 'Pesquisas sobre prevenção e tratamento de doenças do coração.',
    status: 'Em andamento',
    publications: 3,
  },
  {
    id: 3,
    title: 'Medicina Baseada em Evidências',
    description: 'Desenvolvimento de protocolos baseados em evidências científicas de alta qualidade.',
    status: 'Contínuo',
    publications: 10,
  },
  {
    id: 4,
    title: 'Ensaios Clínicos Adaptativos',
    description: 'Metodologias inovadoras de plataforma para ensaios clínicos multicêntricos.',
    status: 'Em andamento',
    publications: 4,
  },
]
