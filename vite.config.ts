import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // En desarrollo el navegador habla solo con el origen de Vite y este reenvía
    // las llamadas /api al backend. Evita problemas de CORS y del certificado
    // de desarrollo HTTPS (secure: false ignora el certificado autofirmado).
    proxy: {
      "/api": {
        target: "https://localhost:7274",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
