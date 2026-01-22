import { defineConfig } from "nitro";

export default defineConfig({
  serverDir: "src",
  routes: {
    "/**": "./src/server.ts",
  },
});
