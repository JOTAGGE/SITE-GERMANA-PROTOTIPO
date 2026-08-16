import { ArrowUpRight } from "lucide-react";
import { testimonials } from "../data/testimonials";
import TestimonialCard from "../components/TestimonialCard";
import { Link } from "react-router-dom";

export default function Depoimentos() {
  return (
    <>
      <section className="page-hero terracotta"><div><span className="eyebrow">Relatos</span><h1>Cada processo tem<br/><em>uma história.</em></h1><p>Relatos reais entrarão aqui após autorização das pacientes.</p></div></section>
      <section className="section warm-section"><div className="testimonial-grid large">{testimonials.concat(testimonials).map((t,i)=><TestimonialCard key={i} item={t}/>)}</div></section>
      <section className="final-cta"><div><span className="eyebrow">Primeiro passo</span><h2>Se quiser, podemos começar por uma conversa.</h2></div><Link className="button cream" to="/contato">Entrar em contato <ArrowUpRight size={17}/></Link></section>
    </>
  );
}