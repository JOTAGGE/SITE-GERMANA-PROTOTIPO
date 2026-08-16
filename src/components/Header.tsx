import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Instagram } from "lucide-react";
import { CONTACT } from "../lib/links";

const links = [
  ["/sobre", "Sobre"],
  ["/especialidades", "Atendimentos"],
  ["/estetica", "Estética"],
  ["/conteudos", "Conteúdos"],
  ["/certificados", "Formação"],
];

const DARK_ROUTES = ["/", "/sobre", "/especialidades", "/conteudos", "/depoimentos", "/contato"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isLight = !DARK_ROUTES.includes(location.pathname);

  return (
    <header className={`site-header ${isLight ? "is-light" : ""}`}>
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark">GB</span>
        <span>Germana Barros</span>
      </Link>
      <nav className={`desktop-nav ${open ? "open" : ""}`}>
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}
        <a
          href={CONTACT.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          onClick={() => setOpen(false)}
        >
          <Instagram size={17} />
        </a>
        <Link className="nav-cta" to="/contato" onClick={() => setOpen(false)}>
          Conversar
        </Link>
      </nav>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Abrir menu">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}