// =====================================================================
// src/main.jsx : le point d'entrée du frontend (le premier fichier exécuté)
// =====================================================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Le fournisseur de la boîte "qui est connecté ?"
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* AuthProvider ENVELOPPE toute l'application : tous les composants à l'intérieur
        (donc toutes les pages) peuvent appeler useAuth(). */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);
