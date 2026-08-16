import { ArrowUpRight, Heart, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";

export default function Sobre() {
  return (
    <>
      <section className="page-hero green">
        <div><span className="eyebrow">Sobre</span><h1>Por trás do cuidado,<br/><em>existe uma história.</em></h1><p>Uma apresentação humana da Germana, sua trajetória e o jeito de fazer fisioterapia.</p></div>
      </section>
      <section className="split-story section">
        <div className="story-image image-placeholder portrait"></div>
        <div className="story-copy">
          <span className="eyebrow">Germana Barros</span>
          <h2>Fisioterapeuta antes de ser apenas um título.</h2>
          <p>Texto mockado para substituir pela biografia real: origem, motivação, experiências, relação com pacientes e construção da atuação domiciliar.</p>
          <div className="mini-values"><span><Heart size={17}/> Acolhimento</span><span><Leaf size={17}/> Cuidado</span></div>
        </div>
      </section>
      <section className="section warm-section">
        <SectionHeader eyebrow="Trajetória" title="Uma carreira construída em movimento." />
        <div className="timeline">
          {["Formação em Fisioterapia", "Primeiras experiências clínicas", "Aperfeiçoamento em reabilitação", "Consolidação do atendimento domiciliar"].map((x,i)=><div className="timeline-item" key={x}><span>0{i+1}</span><div><h3>{x}</h3><p>Descrição mockada da etapa da trajetória profissional.</p></div></div>)}
        </div>
      </section>
      <section className="final-cta"><div><span className="eyebrow">Formação</span><h2>Conheça os certificados e especializações.</h2></div><Link className="button cream" to="/certificados">Ver formação <ArrowUpRight size={17}/></Link></section>
    </>
  );
}