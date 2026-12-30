// Turns the single-page build into static HTML: one file per indexable route, each
// with its own head tags, plus sitemap.xml. Runs after both `vite build` passes
// (see the `build` script), so search engines and link previews get real content
// without executing JavaScript.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverDir = join(root, 'dist-server')

const HEAD_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/
const EMPTY_ROOT = '<div id="root"></div>'

const { render, sitemapEntries, absoluteUrl } = await import(
  pathToFileURL(join(serverDir, 'entry-server.js')).href
)

const template = await readFile(join(dist, 'index.html'), 'utf8')
if (!HEAD_BLOCK.test(template) || !template.includes(EMPTY_ROOT)) {
  throw new Error('index.html is missing the <!--seo--> block or the empty #root element.')
}

// Routes that are not prerendered (redirects, unknown URLs) fall back to this
// empty shell, which vercel.json rewrites to. It must stay free of page markup
// so the client renders it from scratch instead of hydrating the wrong page.
await writeFile(join(dist, 'spa.html'), template)

for (const { path } of sitemapEntries) {
  const { html, head } = render(path)
  // Function replacers: the copy contains "$" (prices), which a string
  // replacement would treat as a capture-group reference.
  const page = template
    .replace(HEAD_BLOCK, () => head)
    .replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`)

  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page)
}

const urls = sitemapEntries
  .map(({ path, lastModified }) =>
    [
      '  <url>',
      `    <loc>${absoluteUrl(path)}</loc>`,
      ...(lastModified ? [`    <lastmod>${lastModified}</lastmod>`] : []),
      '  </url>',
    ].join('\n'),
  )
  .join('\n')

await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

await rm(serverDir, { recursive: true, force: true })

console.log(`Prerendered ${sitemapEntries.length} pages and wrote sitemap.xml`)
