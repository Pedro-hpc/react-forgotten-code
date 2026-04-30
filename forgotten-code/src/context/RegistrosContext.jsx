import { createContext, useContext, useState, useEffect } from "react";

const RegistrosContext = createContext();

export function RegistrosProvider({ children }) {
  const [registros, setRegistros] = useState(() => {
    return JSON.parse(localStorage.getItem("registros")) || [];
  });

  function limparRegistros() {
    setRegistros([]);
    localStorage.removeItem("registros");
  }

  useEffect(() => {
    localStorage.setItem("registros", JSON.stringify(registros));
  }, [registros]);

  function adicionar(valor) {
    setRegistros((prev) => [...prev, valor]);
  }

  function existe(valor) {
    return registros.includes(valor);
  }

  return (
    <RegistrosContext.Provider
      value={{ registros, adicionar, existe, limparRegistros }}>
      {children}
    </RegistrosContext.Provider>
  );
}

export function useRegistros() {
  return useContext(RegistrosContext);
}
