import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  build: {
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL("index.html", import.meta.url)),
        storyboard: fileURLToPath(new URL("storyboard.html", import.meta.url)),
        preview: fileURLToPath(new URL("preview.html", import.meta.url)),
        project: fileURLToPath(new URL("project.html", import.meta.url)),
        demo: fileURLToPath(new URL("demo.html", import.meta.url)),
        morphDemo: fileURLToPath(new URL("morph-demo.html", import.meta.url)),
      },
    },
  },
});
