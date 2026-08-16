import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";

export default function Estetica() {
  return (
    <>
      <section className="page-hero blush"><div><span className="eyebrow">Estética & bem-estar</span><h1>Cuidado que também<br/><em>faz bem por fora.</em></h1><p>Uma área complementar da atuação, apresentada aqui com clareza e responsabilidade.</p></div></section>
      <section className="split-story section">
        <div className="story-image image-placeholder skin"></div>
        <div className="story-copy"><Sparkles/><span className="eyebrow">Lipofuncional</span><h2>Uma experiência de cuidado com o corpo.</h2><p>Conteúdo mockado para explicar o procedimento, indicações, limites e expectativas de forma responsável e sem promessas de resultado.</p><Link className="button dark" to="/contato">Quero saber mais <ArrowUpRight size={17}/></Link></div>
      </section>
      <section className="section warm-section"><SectionHeader eyebrow="Como funciona" title="Informação clara antes de qualquer decisão."/><div className="process-grid">{["Conversa inicial","Avaliação","Plano individual","Acompanhamento"].map((x,i)=><div className="process-card" key={x}><span>0{i+1}</span><h3>{x}</h3><p>Etapa explicada com linguagem simples e acolhedora.</p></div>)}</div></section>
    </>
  );
}