// =====================================================================
// src/api.js : un axios configuré UNE fois pour tout le projet
// Au lieu d'écrire l'adresse du serveur dans chaque requête, on écrit seulement : api.post("/auth/signup", ...)
// =====================================================================

import axios from "axios";

// axios.create fabrique un axios avec des réglages déjà faits
const api = axios.create({
  // Le début commun de toutes les adresses. "/api" sans nom de domaine veut dire :
  // "sur le MÊME site que la page". En local, ce site est http://localhost:5173,
  // et le proxy de Vite (vite.config.js) transmet ensuite la requête au backend.
  //
  // api.post("/auth/signup") part donc vers http://localhost:5173/api/auth/signup,
  // que Vite transmet à http://localhost:3000/auth/signup.
  //

  baseURL: "/api",
});

export default api;
