import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/services";
import SectionHeader from "../components/SectionHeader";

const details = [
  ["neurologica","01","Lesões neurológicas","Reabilitação funcional para pessoas que passaram por AVC ou convivem com condições neurológicas.","Avaliação funcional · Treino de mobilidade · Equilíbrio · Atividades de vida diária"],
  ["dor","02","Dores crônicas","Cuidado gradual para pessoas que convivem com dores persistentes e desejam recuperar confiança no movimento.","Educação em dor · Movimento terapêutico · Rotina · Autonomia"],
  ["idoso","03","Saúde do idoso","Atendimento focado em segurança, independência e qualidade de vida dentro do ambiente familiar.","Equilíbrio · Prevenção de quedas · Força · Mobilidade"],
  ["pos-operatorio","04","Recuperação pós-operatória","Acompanhamento domiciliar para diferentes momentos do processo de recuperação após cirurgia.","Controle funcional · Mobilidade · Retorno gradual · Orientação"],
];

export default function Especialidades() {
  return (
    <>
      <section className="page-hero terracotta"><div><span className="eyebrow">Atendimentos</span><h1>Reabilitar é encontrar<br/><em>um novo caminho.</em></h1><p>Fisioterapia domiciliar pensada para a realidade de cada paciente.</p></div></section>
      <section className="section service-detail-list">
        {details.map(([id,n,title,text,tags])=><article id={id} className="service-detail" key={id}><span className="big-number">{n}</span><div><h2>{title}</h2><p>{text}</p><div className="tag-list">{tags.split(" · ").map(t=><span key={t}>{t}</span>)}</div><Link className="text-link" to="/contato">Conversar sobre esse atendimento <ArrowUpRight size={16}/></Link></div><div className="detail-photo"></div></article>)}
      </section>
    </>
  );
}