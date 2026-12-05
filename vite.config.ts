import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative asset paths: the build works at a domain root or under a sub-path.
  base: "./",
  plugins: [react()],
  server: {
    port: 3000,
    // The project lives in a OneDrive folder, where file-change events can be missed.
    // Polling makes the dev server reliably pick up edits.
    watch: { usePolling: true, interval: 300 },
  },
  preview: { port: 3000 },
});
