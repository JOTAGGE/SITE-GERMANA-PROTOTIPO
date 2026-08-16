import { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { certificates } from "../data/certificates";
import CertificateCard from "../components/CertificateCard";

export default function Certificados() {
  const [selected, setSelected] = useState<any>(null);
  return (
    <>
      <section className="page-hero cream-page"><div><span className="eyebrow">Formação</span><h1>Conhecimento também<br/><em>é parte do cuidado.</em></h1><p>Formações, cursos e aperfeiçoamentos que sustentam a prática profissional.</p></div></section>
      <section className="section"><div className="certificate-grid">{certificates.map((c,i)=><CertificateCard key={i} item={c} onOpen={()=>setSelected(c)}/>)}</div></section>
      {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="certificate-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><div className="modal-paper"><span>{selected.category}</span><h2>{selected.title}</h2><p>Documento mockado para substituir pelo certificado real.</p><strong>{selected.year}</strong></div></div></div>}
      <section className="final-cta"><div><span className="eyebrow">Mais detalhes</span><h2>Quer conhecer o trabalho de perto?</h2></div><a className="button cream" href="https://wa.me/5581999999999" target="_blank" rel="noreferrer">Conversar <ArrowUpRight size={17}/></a></section>
    </>
  );
}