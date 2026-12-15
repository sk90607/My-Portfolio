import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built site work on GitHub Pages sub-paths as well as Netlify/Vercel
export default defineConfig({
  plugins: [react()],
  base: "./",
});
