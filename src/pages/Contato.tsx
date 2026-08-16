import { Clock3, Instagram, MapPin, MessageCircle } from "lucide-react";
import ContactForm from "../components/ContactForm";
import { CONTACT, whatsappMessage } from "../lib/links";

export default function Contato() {
  return (
    <>
      <section className="page-hero green"><div><span className="eyebrow">Contato</span><h1>Conte o que está<br/><em>acontecendo.</em></h1><p>Você não precisa chegar com todas as respostas. A conversa começa por aqui.</p></div></section>
      <section className="contact-section section">
        <div className="contact-info">
          <a className="contact-method" href={whatsappMessage("Olá, Germana! Gostaria de conversar sobre fisioterapia domiciliar.")} target="_blank" rel="noreferrer"><MessageCircle/><div><small>WhatsApp</small><strong>Falar diretamente</strong></div></a>
          <a className="contact-method" href={CONTACT.instagram} target="_blank" rel="noreferrer"><Instagram/><div><small>Instagram</small><strong>@germanabarros</strong></div></a>
          <div className="contact-method"><MapPin/><div><small>Atendimento</small><strong>Recife · PE</strong><span>Domiciliar</span></div></div>
          <div className="contact-method"><Clock3/><div><small>Disponibilidade</small><strong>Manhã e noite</strong><span>Horários mediante agendamento</span></div></div>
        </div>
        <ContactForm/>
      </section>
    </>
  );
}