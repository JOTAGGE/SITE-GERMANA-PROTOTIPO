import { Link } from "react-router-dom";
export default function NotFound() {
  return <section className="not-found"><span>404</span><h1>Essa página tomou outro caminho.</h1><Link className="button dark" to="/">Voltar ao início</Link></section>;
}