import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  preview: { allowedHosts: true },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        project: resolve(import.meta.dirname, "project.html"),
        analytics: resolve(import.meta.dirname, "analytics.html"),
      },
    },
  },
});
