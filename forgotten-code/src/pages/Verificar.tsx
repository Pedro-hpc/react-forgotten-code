import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useRegistros } from "../context/RegistrosContext";

export default function Verificar() {
  const [valor, setValor] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipo, setTipo] = useState("");

  const { existe, limparRegistros } = useRegistros();
  const navigate = useNavigate();

  // ✅ Garante que o fundo sempre começa normal
  useEffect(() => {
    document.body.classList.remove("erro-body");

    return () => {
      document.body.classList.remove("erro-body");
    };
  }, []);

  function verificar() {
    if (!valor.trim()) return;

    const body = document.body;

    if (existe(valor)) {
      setMensagem("Valor encontrado ✅");
      setTipo("sucesso");

      // 🔄 Volta pro fundo normal
      body.classList.remove("erro-body");
    } else {
      setMensagem("⚠️ NÃO EXISTE!");
      setTipo("erro");

      // 🔴 Ativa fundo vermelho
      body.classList.add("erro-body");
    }

    setValor("");
  }

  function handleLimpar() {
    if (confirm("Tem certeza que deseja apagar todos os registros?")) {
      limparRegistros();
      setMensagem("Registros apagados!");
      setTipo("sucesso");

      document.body.classList.remove("erro-body");
    }
  }

  return (
    <div className="wrapper">
      <img src="/logo.png" alt="Logo" className="logo" />
      <div className={`container ${tipo === "erro" ? "erro-bg" : ""}`}>
        <h2>Verificar valor</h2>

        <input
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && verificar()}
          placeholder="Digite para verificar"
        />

        <button onClick={verificar}>Verificar</button>

        {mensagem && (
          <div
            className={`alerta ${
              tipo === "sucesso" ? "alerta-sucesso" : "alerta-erro"
            }`}>
            {mensagem}
          </div>
        )}

        <button onClick={() => navigate("/")} className="botao-secundario">
          Voltar
        </button>

        <button onClick={handleLimpar} className="botao-perigo">
          Limpar registros
        </button>
      </div>
    </div>
  );
}
