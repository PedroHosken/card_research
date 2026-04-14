import { FaWhatsapp } from 'react-icons/fa'
import './WhatsAppButton.css'

const PHONE = '5531997805010'
const MESSAGE = encodeURIComponent(
  'Olá! Tenho interesse em participar de uma pesquisa clínica da CardResearch. Gostaria de mais informações.'
)

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${PHONE}?text=${MESSAGE}`}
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
