// =====================================================================
// src/context/AuthContext.jsx : qui est connecté ? (partagé par toute l'application)
// =====================================================================

// createContext : fabrique la "boîte partagée"
import { createContext, useContext, useEffect, useState } from "react";

// Notre axios configuré (src/api.js)
import api from "../api";

// ---------- 1. La boîte ----------
// null = la valeur par défaut, utilisée si un composant lit la boîte en dehors du Provider.
const AuthContext = createContext(null);

// ---------- 2. Le Provider : il remplit la boîte et la distribue ----------
// "children" = tout ce qui sera placé à l'intérieur de <AuthProvider>

export const AuthProvider = ({ children }) => {
  // L'utilisateur connecté. null = personne n'est connecté.
  const [user, setUser] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Le navigateur joint le cookie tout seul à cette requête
        // (React ne le voit jamais : il est httpOnly).
        const response = await api.get("/auth/me");
        setUser(response.data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Déconnexion : le serveur efface le cookie (le JavaScript ne peut pas le faire :
  // il est httpOnly), puis on vide l'utilisateur dans le state.
  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  // "value" = ce qu'on met dans la boîte. Tous les composants à l'intérieur y ont accès.
  return (
    <AuthContext.Provider value={{ user, setUser, isLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ---------- 3. Un raccourci pour lire la boîte ----------
// Dans un composant, on écrit : const { user, setUser } = useAuth();
export const useAuth = () => useContext(AuthContext);
