import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base relativa: funciona en GitHub Pages (en subcarpeta) y en cualquier hosting
export default defineConfig({ base: "./", plugins: [react(), tailwindcss()] });
