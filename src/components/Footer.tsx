import { Link } from "react-router-dom";
import { Instagram, ArrowUpRight } from "lucide-react";
import { CONTACT } from "../lib/links";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="footer-title">Germana Barros</div>
        <p>Fisioterapia domiciliar com presença, técnica e cuidado humano.</p>
      </div>
      <div className="footer-links">
        <Link to="/sobre">Sobre</Link>
        <Link to="/especialidades">Atendimentos</Link>
        <Link to="/certificados">Formação</Link>
        <Link to="/contato">Contato</Link>
        <a href={CONTACT.instagram} target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a>
      </div>
      <div className="footer-bottom">
        <span>Recife · PE</span>
        <span>© 2026 Germana Barros</span>
      </div>
    </footer>
  );
}