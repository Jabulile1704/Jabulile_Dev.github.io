// Checks the site, then copies site/ to dist/, which both deploy workflows upload.
import { cp, readdir, readFile, rm } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const files = new Set((await readdir('site', { recursive: true })).map((f) => f.replaceAll('\\', '/')))
const missing = []

for (const f of files) if (/\.js$/.test(f)) execFileSync(process.execPath, ['--check', `site/${f}`], { stdio: 'inherit' })

const html = await readFile('site/index.html', 'utf8')
for (const [, src] of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) if (!files.has(src)) missing.push(src)

// Run content.js to find every image that a project or certificate points at.
const content = await readFile('site/content.js', 'utf8')
const { REPOS, CERTS } = new Function(`${content}; return { REPOS, CERTS }`)()
const images = [...REPOS.flatMap((r) => r.screens.map((s) => s[1])), ...CERTS.flatMap((c) => (c.img ? [`img/${c.img}.webp`, `img/${c.img}-s.webp`] : []))]
for (const i of images) if (!files.has(i)) missing.push(i)

if (missing.length) {
  console.error('Missing files:\n' + [...new Set(missing)].join('\n'))
  process.exit(1)
}
await rm('dist', { recursive: true, force: true })
await cp('site', 'dist', { recursive: true })
console.log(`Built dist: ${files.size} entries, ${REPOS.length} repos, ${CERTS.length} certificates.`)
