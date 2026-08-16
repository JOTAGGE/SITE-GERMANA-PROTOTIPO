import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { whatsappMessage } from "../lib/links";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle"|"loading"|"success">("idle");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("success"), 700);
  }
  if (status === "success") return (
    <div className="form-success">
      <CheckCircle2 size={42}/>
      <h3>Mensagem recebida.</h3>
      <p>Este é um protótipo. No projeto real, o formulário será conectado ao canal escolhido pela cliente.</p>
      <a className="button dark" href={whatsappMessage("Olá, Germana! Enviei uma mensagem pelo site e gostaria de conversar.")} target="_blank" rel="noreferrer">Continuar pelo WhatsApp</a>
    </div>
  );
  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Seu nome<input required name="name" placeholder="Como podemos chamar você?" /></label>
      <label>WhatsApp<input required name="phone" placeholder="(81) 99999-9999" /></label>
      <label>Sobre o que você gostaria de conversar?<textarea required name="message" rows={5} placeholder="Conte brevemente o que está acontecendo..." /></label>
      <button className="button dark" disabled={status === "loading"}>
        {status === "loading" ? "Enviando..." : <>Enviar mensagem <Send size={17}/></>}
      </button>
    </form>
  );
}