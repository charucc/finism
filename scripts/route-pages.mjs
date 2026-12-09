// GitHub Pages has no SPA rewrites: give every route its own index.html so direct links answer 200, not 404.
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs'
const paths = [...readFileSync('src/routes.ts', 'utf8').matchAll(/path: '([^']+)'/g)].map((m) => m[1])
const guides = [...readFileSync('src/content.ts', 'utf8').matchAll(/slug: '([^']+)'/g)].map((m) => `/insights/guides/${m[1]}`)
for (const p of [...paths, ...guides]) { mkdirSync(`dist${p}`, { recursive: true }); copyFileSync('dist/index.html', `dist${p}/index.html`) }
console.log(`route pages: ${paths.length + guides.length}`)
