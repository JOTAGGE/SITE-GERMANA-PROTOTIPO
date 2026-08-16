import { ArrowDown, ArrowUpRight, Leaf, HeartHandshake, Home as HomeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";
import { services } from "../data/services";
import { testimonials } from "../data/testimonials";
import { posts } from "../data/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo"></div>
        <div className="hero-glass">
          <div className="hero-copy">
            <span className="eyebrow">Fisioterapia domiciliar · Recife</span>
            <h1>Cuidar do corpo é também <em>cuidar da vida.</em></h1>
            <p>Reabilitação individualizada, no conforto de casa e no ritmo de cada pessoa.</p>
            <div className="hero-actions">
              <Link className="button cream" to="/contato">Quero conversar <ArrowUpRight size={17}/></Link>
              <Link className="text-link light" to="/especialidades">Conhecer atendimentos <ArrowDown size={15}/></Link>
            </div>
          </div>
          <div className="hero-note">
            <Leaf size={17}/>
            <span>Movimento<br/><strong>com propósito.</strong></span>
          </div>
        </div>
      </section>

      <section className="intro section">
        <SectionHeader eyebrow="Um jeito diferente de cuidar" title="A fisioterapia começa antes do exercício." text="Cada atendimento parte da pessoa, da rotina e do momento que ela está vivendo. Técnica e acolhimento caminham juntos." />
        <div className="intro-pillars">
          <div><HomeIcon/><strong>No seu espaço</strong><p>Atendimento exclusivamente domiciliar.</p></div>
          <div><HeartHandshake/><strong>De forma individual</strong><p>Planos pensados para cada história.</p></div>
          <div><Leaf/><strong>Com presença</strong><p>Orientação para além da sessão.</p></div>
        </div>
      </section>

      <section className="services section dark-section">
        <SectionHeader light eyebrow="Especialidades" title="Cuidado onde você mais precisa." text="Áreas de atuação para diferentes fases de recuperação, dor e autonomia." />
        <div className="service-grid">{services.map(s => <ServiceCard key={s.id} service={s}/>)}</div>
        <Link className="button outline-light" to="/especialidades">Ver todos os atendimentos <ArrowUpRight size={17}/></Link>
      </section>

      <section className="split-story section">
        <div className="story-image image-placeholder botanical"></div>
        <div className="story-copy">
          <span className="eyebrow">Sobre Germana</span>
          <h2>Profissional, cuidadora e parceira no processo.</h2>
          <p>Uma apresentação mais pessoal da trajetória, formação e da maneira de trabalhar da Germana entra aqui após a validação das informações reais.</p>
          <Link className="text-link" to="/sobre">Conhecer a trajetória <ArrowUpRight size={16}/></Link>
        </div>
      </section>

      <section className="testimonials section warm-section">
        <SectionHeader eyebrow="Relatos" title="Quem recebe cuidado também tem o que contar." />
        <div className="testimonial-grid">{testimonials.map((t, i) => <TestimonialCard key={i} item={t}/>)}</div>
        <Link className="button dark" to="/depoimentos">Ver relatos <ArrowUpRight size={17}/></Link>
      </section>

      <section className="content-preview section">
        <div className="content-head">
          <SectionHeader eyebrow="Da minha mesa" title="Conteúdo para levar o cuidado para casa." text="Posts e materiais educativos publicados nas redes." />
          <Link className="text-link" to="/conteudos">Ver conteúdos <ArrowUpRight size={16}/></Link>
        </div>
        <div className="post-grid">{posts.map((p, i) => <article className={`post-card post-${i}`} key={p.title}><div className="post-image"></div><div className="post-meta">{p.type} · {p.date}</div><h3>{p.title}</h3></article>)}</div>
      </section>

      <section className="final-cta">
        <div><span className="eyebrow">Vamos conversar?</span><h2>Seu próximo passo pode começar com uma conversa.</h2></div>
        <Link className="button cream" to="/contato">Falar com Germana <ArrowUpRight size={17}/></Link>
      </section>
    </>
  );
}