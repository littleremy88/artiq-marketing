import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

/** Serve prerendered `route.html` files at `/route` during preview. */
function previewHtmlRoutes(): Plugin {
  return {
    name: "preview-html-routes",
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const raw = req.url ?? "/";
        const [pathname, search] = raw.split("?");
        if (
          pathname &&
          pathname !== "/" &&
          !pathname.includes(".") &&
          existsSync(join(server.config.root, "dist", `${pathname.replace(/\/$/, "").slice(1)}.html`))
        ) {
          req.url = `${pathname.replace(/\/$/, "")}.html${search ? `?${search}` : ""}`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), previewHtmlRoutes()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
