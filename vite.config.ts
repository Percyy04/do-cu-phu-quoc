import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import { createApi } from "./src/infrastructure/api.ts";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      fs: { deny: ["**/*.db*", "**/.env*", "**/.git/**", "**/*.{crt,pem}"] },
    },
    plugins: [
      tailwindcss(),
      {
        name: "local-api",
        configureServer(server) {
          server.middlewares.use(createApi(undefined, env.ADMIN_PASSWORD));
        },
      },
    ],
  };
});
