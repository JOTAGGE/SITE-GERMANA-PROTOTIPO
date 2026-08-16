import { Award, ArrowUpRight } from "lucide-react";
export default function CertificateCard({ item, onOpen }: { item: any; onOpen?: () => void }) {
  return (
    <button className="certificate-card" onClick={onOpen}>
      <div className="certificate-paper">
        <Award size={28}/>
        <span>{item.category}</span>
        <strong>{item.title}</strong>
        <small>{item.year}</small>
      </div>
      <ArrowUpRight size={17}/>
    </button>
  );
}