import { ArrowUpRight, Brain, HeartPulse, Accessibility, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const icons = { brain: Brain, pulse: HeartPulse, elder: Accessibility, recover: ShieldCheck };

export default function ServiceCard({ service }: { service: any }) {
  const Icon = icons[service.icon as keyof typeof icons];
  return (
    <Link className="service-card" to={service.href}>
      <div className="service-icon"><Icon size={22}/></div>
      <span className="service-number">{service.id === "neuro" ? "01" : service.id === "pain" ? "02" : service.id === "elderly" ? "03" : "04"}</span>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <span className="card-arrow"><ArrowUpRight size={19}/></span>
    </Link>
  );
}