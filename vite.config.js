import path from "path";
import { readdirSync } from "fs";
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
      // home page plus every page folder that has an index.html (services/, work/ from scripts/pages.mjs, about/)
      input: Object.fromEntries([
        ["main", path.resolve(__dirname, "index.html")],
        ...["services", "work"].flatMap((dir) =>
          readdirSync(path.resolve(__dirname, dir), { withFileTypes: true })
            .filter((d) => d.isDirectory())
            .map((d) => [`${dir}-${d.name}`, path.resolve(__dirname, dir, d.name, "index.html")])
        ),
        ["work", path.resolve(__dirname, "work/index.html")],
        ["about", path.resolve(__dirname, "about/index.html")],
        ["guides", path.resolve(__dirname, "guides/index.html")],
        ["societies", path.resolve(__dirname, "housing-societies/index.html")],
        ["south-mumbai", path.resolve(__dirname, "south-mumbai/index.html")],
      ]),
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
