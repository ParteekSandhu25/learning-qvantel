import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "https://bssapi-q-sit-pf.qvantel.systems/api",
        changeOrigin: true,
        secure: false, // allow self-signed cert if needed
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
