import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react()],

  // le token voyage dans un cookie httpOnly. Le proxy sert à ce cookie : sans lui, le navigateur verrait deux sites différents en ligne, et le cookie ne serait pas envoyé.
  server: {
    proxy: {
      // Toute adresse qui commence par /api est transmise au backend
      "/api": {
        target: "http://localhost:3000",
        // /api/auth/signup devient /auth/signup : on retire le préfixe /api
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
