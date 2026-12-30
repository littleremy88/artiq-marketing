import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath, URL } from "node:url";

const dist = fileURLToPath(new URL("./dist", import.meta.url));

/**
 * Makes `vite preview` route like production (see vercel.json): a prerendered
 * page is served from its own index.html, and any other path gets the empty
 * SPA shell. Without this, preview answers every path with the home page.
 */
function productionRoutingPreview(): Plugin {
  return {
    name: "production-routing-preview",
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url ?? "/", "http://localhost");
        if (req.method === "GET" && !extname(url.pathname)) {
          const path = url.pathname.replace(/\/+$/, "");
          const isPrerendered = existsSync(join(dist, path, "index.html"));
          req.url = (isPrerendered ? `${path}/index.html` : "/spa.html") + url.search;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), productionRoutingPreview()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
