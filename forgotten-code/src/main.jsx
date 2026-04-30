import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { RegistrosProvider } from "./context/RegistrosContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RegistrosProvider>
      <App />
    </RegistrosProvider>
  </React.StrictMode>,
);
