import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Relative base, so the built demo also works from a GitHub Pages subfolder.
export default defineConfig({ base: "./", plugins: [react(), tailwindcss()] });
