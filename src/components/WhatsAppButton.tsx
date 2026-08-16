import { MessageCircle } from "lucide-react";
import { whatsappMessage } from "../lib/links";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappMessage("Olá, Germana! Gostaria de saber mais sobre o atendimento domiciliar.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com Germana pelo WhatsApp"
    >
      <MessageCircle size={21}/>
      <span>Falar pelo WhatsApp</span>
    </a>
  );
}