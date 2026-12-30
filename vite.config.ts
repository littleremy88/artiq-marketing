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
      server.middlewares.use((req, res, next) => {
        const raw = req.url ?? "/";
        const [pathname, search] = raw.split("?");
        if (pathname === "/waitlist" || pathname === "/auth" || pathname === "/account") {
          res.statusCode = 302;
          res.setHeader("Location", "/download");
          res.end();
          return;
        }
        if (pathname && pathname !== "/" && !pathname.includes(".")) {
          const file = `${pathname.replace(/\/$/, "").slice(1)}.html`;
          if (existsSync(join(server.config.root, "dist", file))) {
            req.url = `${pathname.replace(/\/$/, "")}.html${search ? `?${search}` : ""}`;
          } else if (existsSync(join(server.config.root, "dist", "404.html"))) {
            req.url = `/404.html${search ? `?${search}` : ""}`;
            const originalEnd = res.end.bind(res);
            res.end = ((...args: Parameters<typeof res.end>) => {
              res.statusCode = 404;
              return originalEnd(...args);
            }) as typeof res.end;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [react(), previewHtmlRoutes()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
