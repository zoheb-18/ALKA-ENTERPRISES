import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import seoSnapshot from "./vite.seo.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoSnapshot()],
  build: {
    rollupOptions: {
      // main page plus one page per core service (see src/ServicePage.jsx)
      input: {
        main: path.resolve(__dirname, "index.html"),
        "waterproofing": path.resolve(__dirname, "services/waterproofing/index.html"),
        "structural-repair": path.resolve(__dirname, "services/structural-repair/index.html"),
        "building-restoration": path.resolve(__dirname, "services/building-restoration/index.html"),
        "turnkey-fit-outs": path.resolve(__dirname, "services/turnkey-fit-outs/index.html"),
      },
      // separate vendor files so browsers cache them across site updates
      output: { manualChunks: { react: ["react", "react-dom"], motion: ["gsap", "motion", "lenis"] } },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
