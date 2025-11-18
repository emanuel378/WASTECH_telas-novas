import { BrowserRouter, Route, Routes } from "react-router-dom";
import EtoCalc from "./pages/ETo";  // Nome correto do componente
import KC from "./Ko/kc";
import EtcCalculator from "./ETC/etc";

function RoutesApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EtoCalc/>} />     {/* Corrigido: EtoCalc */}
        <Route path="/kc" element={<KC/>} />    {/* Mantenha minúsculo */}
        <Route path="/etc" element={<EtcCalculator/>} /> {/* Nova rota */}
      </Routes>
    </BrowserRouter>
  );
}

export default RoutesApp;