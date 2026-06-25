// ============================================================
// Dados centrais do site — CardioLab
// Fonte: material institucional (flyer) + identidade da marca.
// Altere aqui e o site inteiro acompanha.
// ============================================================

export const site = {
  name: 'CardioLab',
  tagline: 'Pesquisa Clínica · Ciência · Cuidado · Esperança',
  motto: 'qui immutat scientia',
  lead: 'Dr. Gilmar Reis',
  leadRole: 'Cardiologista · Pesquisador Clínico',
  yearsActive: '20+',
}

// --- Contatos (do flyer oficial) ---
export const contact = {
  phoneFixed: '(31) 3241-6574',
  phoneFixedHref: 'tel:+553132416574',
  phoneMobile: '(31) 99831-5300',
  phoneMobileHref: 'tel:+5531998315300',
  whatsappNumber: '5531998315300',
  email: 'coordpesq@cardresearch.org',
  emailHref: 'mailto:coordpesq@cardresearch.org',
  address: 'Santa Efigênia — Belo Horizonte, MG',
  addressFull:
    'Rua dos Otoni, 735 — 10º andar, Salas 1005 & 1006, Santa Efigênia, Belo Horizonte — MG, 30150-274',
  hours: 'Seg a Sex: 07:00 – 18:00',
  instagramLab: 'cardiolab_bh',
  instagramLabUrl: 'https://instagram.com/cardiolab_bh',
  instagramDoctor: 'drgilmarreis',
  instagramDoctorUrl: 'https://instagram.com/drgilmarreis',
}

// Monta um link de WhatsApp já com mensagem pré-preenchida.
export function whatsappLink(message) {
  return (
    `https://wa.me/${contact.whatsappNumber}?text=` +
    encodeURIComponent(message || 'Olá! Gostaria de saber mais sobre as pesquisas da CardioLab.')
  )
}

// --- Condições atendidas (foco do flyer) ---
export const conditions = [
  { label: 'Problemas cardíacos', icon: 'heart' },
  { label: 'Insuficiência cardíaca', icon: 'activity' },
  { label: 'Histórico de infarto', icon: 'alert' },
  { label: 'Colesterol elevado', icon: 'droplet' },
  { label: 'Diabetes', icon: 'thermometer' },
  { label: 'Obesidade', icon: 'scale' },
]
