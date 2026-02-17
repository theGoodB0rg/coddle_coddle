#!/usr/bin/env node
/* eslint-disable no-console */

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const PAGES_DIR = path.join(ROOT_DIR, 'src', 'pages')
const OUTPUT_PATH = path.join(ROOT_DIR, 'public', 'sitemap.xml')

const SITE_URL = String(process.env.NUXT_PUBLIC_SITE_URL ?? 'https://thegoodb0rg.github.io/coddle_coddle').replace(
  /\/+$/,
  ''
)
const TODAY = new Date().toISOString().split('T')[0]

async function collectRoutes(dir, baseRoute = '') {
  const children = await fs.readdir(dir, { withFileTypes: true })
  const routes = []

  for (const child of children) {
    if (child.isDirectory()) {
      const nestedBase = `${baseRoute}/${child.name}`
      const nestedRoutes = await collectRoutes(path.join(dir, child.name), nestedBase)
      routes.push(...nestedRoutes)
      continue
    }

    if (!child.isFile() || !child.name.endsWith('.vue')) continue
    if (child.name.startsWith('_') || child.name.startsWith('[')) continue

    const name = child.name.replace(/\.vue$/, '')
    const segment = name === 'index' ? '' : name
    const route = `${baseRoute}/${segment}`.replace(/\/{2,}/g, '/').replace(/\/+$/, '')
    routes.push(route === '' ? '/' : route)
  }

  return routes
}

function buildUrl(route) {
  if (route === '/' || route === '') {
    return SITE_URL
  }
  return `${SITE_URL}${route}`
}

function buildUrlEntry(route) {
  const loc = buildUrl(route)
  const changefreq = route === '/' ? 'daily' : 'weekly'
  const priority = route === '/' ? '1.0' : '0.8'
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
}

async function main() {
  console.log('🗺️  Generating sitemap...')
  const routes = await collectRoutes(PAGES_DIR)
  const uniqueRoutes = Array.from(new Set(routes)).sort((a, b) => a.localeCompare(b))

  if (uniqueRoutes.length === 0) {
    throw new Error('No routes discovered—ensure pages are available in src/pages.')
  }

  const urlset = uniqueRoutes.map((route) => buildUrlEntry(route)).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlset}\n</urlset>\n`

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true })
  await fs.writeFile(OUTPUT_PATH, xml, 'utf8')
  console.log(
    `✅ Sitemap generated with ${uniqueRoutes.length} routes → ${path.relative(process.cwd(), OUTPUT_PATH)}`
  )
}

main().catch((error) => {
  console.error('❌ Failed to generate sitemap:', error)
  process.exitCode = 1
})
