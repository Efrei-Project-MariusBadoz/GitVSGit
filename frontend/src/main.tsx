// ========================================================================
// FICHIER : main.tsx
// ROLE   : Point d'entree de l'application React.
//          Il monte le composant App dans la page HTML.
// ========================================================================

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
