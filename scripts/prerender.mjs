// Writes a static HTML file for every public route after the client and SSR builds.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const { notFoundSeo, pageSeo, renderPage } = await import(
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

const notFoundHtml = renderPage("/this-page-does-not-exist", template).replace(
  /<link rel="canonical" href="[^"]*"\s*\/>/,
  `<link rel="canonical" href="https://artiqstore.com${notFoundSeo.path}" />`
);
writeFileSync(join(dist, "404.html"), notFoundHtml);
console.log("prerendered 404 -> dist/404.html");
