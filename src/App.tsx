import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Especialidades from "./pages/Especialidades";
import Estetica from "./pages/Estetica";
import Conteudos from "./pages/Conteudos";
import Certificados from "./pages/Certificados";
import Depoimentos from "./pages/Depoimentos";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/especialidades" element={<Especialidades />} />
        <Route path="/estetica" element={<Estetica />} />
        <Route path="/conteudos" element={<Conteudos />} />
        <Route path="/certificados" element={<Certificados />} />
        <Route path="/depoimentos" element={<Depoimentos />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}