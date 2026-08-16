import { Instagram, ArrowUpRight } from "lucide-react";
import { posts } from "../data/content";
import { CONTACT } from "../lib/links";

export default function Conteudos() {
  return (
    <>
      <section className="page-hero green"><div><span className="eyebrow">Conteúdos</span><h1>Informação que<br/><em>continua depois da consulta.</em></h1><p>Um espaço para reunir conteúdos publicados nas redes e materiais educativos.</p></div></section>
      <section className="section"><div className="post-wall">{[...posts,...posts].map((p,i)=><article className="wall-card" key={i}><div className="post-image"></div><div><small>{p.type} · {p.date}</small><h3>{p.title}</h3><a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="text-link">Ver no Instagram <ArrowUpRight size={15}/></a></div></article>)}</div></section>
      <section className="instagram-banner"><Instagram size={30}/><div><span className="eyebrow">Acompanhe por lá</span><h2>Mais conteúdo no Instagram.</h2></div><a className="button cream" href={CONTACT.instagram} target="_blank" rel="noreferrer">Abrir Instagram <ArrowUpRight size={17}/></a></section>
    </>
  );
}