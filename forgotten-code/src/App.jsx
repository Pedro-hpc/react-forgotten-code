import { BrowserRouter, Routes, Route } from "react-router-dom";
import Adicionar from "./pages/Adicionar";
import Verificar from "./pages/Verificar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Adicionar />} />
        <Route path="/verificar" element={<Verificar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
