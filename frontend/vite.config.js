import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Proxy requests starting with '/api' to your backend
      "/api": {
        target: "http://localhost:3000", // Your backend server address
        changeOrigin: true, // Needed for virtual hosted sites
        // rewrite: (path) => path.replace(/^\/api/, ''), // Optional: remove the '/api' prefix from the backend request
        cookieDomainRewrite: "localhost", // Helps with cookie domain issues
      },
    },
  },
});
