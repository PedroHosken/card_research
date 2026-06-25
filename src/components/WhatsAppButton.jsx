import { FaWhatsapp } from 'react-icons/fa'
import { whatsappLink } from '../data/site'
import './WhatsAppButton.css'

const LINK = whatsappLink(
  'Olá! Tenho interesse em participar de uma pesquisa clínica da CardioLab. Gostaria de mais informações.'
)

export default function WhatsAppButton() {
  return (
    <a
      href={LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Contato via WhatsApp"
    >
      <FaWhatsapp />
      <span className="whatsapp-btn__label">Fale Conosco</span>
    </a>
  )
}
