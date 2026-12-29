import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { createApi } from "./src/infrastructure/api.ts";
export default defineConfig({
  server: {
    fs: { deny: ["**/*.db*", "**/.env*", "**/.git/**", "**/*.{crt,pem}"] },
  },
  plugins: [
    tailwindcss(),
    {
      name: "local-api",
      configureServer(server) {
        server.middlewares.use(createApi());
      },
    },
  ],
});
