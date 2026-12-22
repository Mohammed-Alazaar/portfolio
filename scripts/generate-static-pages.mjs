// Runs after `vite build`. Writes the real HTML of every public page, so search
// engines and link previews get the full content without running JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const server = join(root, 'dist-ssr')
const { getMeta, projects, publicPaths, redirects, render, site } = await import(pathToFileURL(join(server, 'entry-server.js')))
const template = await readFile(join(dist, 'index.html'), 'utf8')

// Change this when the content of the public pages changes. It is a fixed date
// so the sitemap does not claim an update on every deploy.
const lastmod = '2026-12-22'

const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function head(meta) {
  const tag = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escape(content)}" />`
  return [
    `<title>${escape(meta.title)}</title>`,
    tag('name', 'description', meta.description),
    tag('name', 'robots', meta.noindex ? 'noindex' : 'index, follow, max-image-preview:large'),
    !meta.noindex && `<link rel="canonical" href="${meta.url}" />`,
    tag('property', 'og:type', meta.type),
    tag('property', 'og:site_name', site.name),
    tag('property', 'og:locale', 'en_US'),
    tag('property', 'og:title', meta.title),
    tag('property', 'og:description', meta.description),
    tag('property', 'og:url', meta.url),
    tag('property', 'og:image', meta.image),
    tag('property', 'og:image:width', '1200'),
    tag('property', 'og:image:height', '630'),
    tag('property', 'og:image:alt', meta.title),
    tag('name', 'twitter:card', 'summary_large_image'),
    tag('name', 'twitter:title', meta.title),
    tag('name', 'twitter:description', meta.description),
    tag('name', 'twitter:image', meta.image),
    meta.schema && `<script type="application/ld+json" id="schema">${JSON.stringify(meta.schema).replaceAll('<', '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}

const page = (meta, body = '') => template
  .replace(/<!--head-->.*?<!--\/head-->/s, () => head(meta))
  .replace('<!--app-->', () => body)

async function save(path, html) {
  const file = join(dist, path)
  await mkdir(join(file, '..'), { recursive: true })
  await writeFile(file, html)
}

for (const path of publicPaths) await save(`${path}index.html`, page(getMeta(path), render(path)))

await save('404.html', page(getMeta('/404/'), render('/404/')))
await save('admin/index.html', page({ ...getMeta('/404/'), title: 'Admin', description: 'Portfolio administration.' }))

// GitHub Pages cannot send a 301, so old addresses use an instant refresh with
// a canonical link, which search engines treat as a permanent move.
for (const [from, to] of Object.entries(redirects)) {
  const url = `${site.url}/${to}/`
  await save(`${from}/index.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
</head>
<body><p>This page moved to <a href="${url}">${url}</a>.</p></body>
</html>
`)
}

const images = Object.fromEntries(projects.filter((p) => p.image).map((p) => [`/project/${p.id}/`, `${site.url}/img/${p.image}-1440.webp`]))
await save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${publicPaths.map((path) => `  <url>
    <loc>${site.url}${path}</loc>
    <lastmod>${lastmod}</lastmod>${images[path] ? `
    <image:image><image:loc>${images[path]}</image:loc></image:image>` : ''}
  </url>`).join('\n')}
</urlset>
`)

await rm(server, { recursive: true, force: true })
console.log(`Wrote ${publicPaths.length} pages, ${Object.keys(redirects).length} redirects, the 404 page, the admin shell and the sitemap.`)
