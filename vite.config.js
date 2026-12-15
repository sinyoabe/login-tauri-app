import { defineConfig } from "vite";

export default defineConfig({
  clearScreen: false,
  server: {
    port: 3366,
    strictPort: true,
    host: "0.0.0.0",
  },
});
