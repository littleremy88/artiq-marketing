// Writes a static HTML file for every public route after the client and SSR builds.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const { pageSeo, renderPage } = await import(
  pathToFileURL(join(root, "dist-server/entry-server.js")).href
);

for (const page of pageSeo) {
  const html = renderPage(page.path, template);
  const outfile =
    page.path === "/"
      ? join(dist, "index.html")
      : join(dist, `${page.path.slice(1)}.html`);
  mkdirSync(dirname(outfile), { recursive: true });
  writeFileSync(outfile, html);
  console.log(`prerendered ${page.path} -> ${outfile.slice(root.length + 1)}`);
}
