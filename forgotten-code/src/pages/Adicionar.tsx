import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegistros } from "../context/RegistrosContext";

export default function Adicionar() {
  const [valor, setValor] = useState("");
  const { adicionar } = useRegistros();
  const navigate = useNavigate();

  function handleAdd() {
    if (!valor.trim()) return;
    adicionar(valor);
    setValor("");
  }

  return (
    <div className="wrapper">
      <img src="/logo.png" alt="Logo" className="logo" />
      <div className="container">
        <h2>Adicionar valor</h2>

        <input
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Digite um valor"
        />

        <button onClick={handleAdd}>Adicionar</button>

        <button
          onClick={() => navigate("/verificar")}
          className="botao-secundario">
          Ir para verificação
        </button>
      </div>
    </div>
  );
}
