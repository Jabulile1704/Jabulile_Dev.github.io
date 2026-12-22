// Local server that sends the same security headers as Azure, so CSP problems show up before deploy.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize, sep } from 'node:path'

const root = process.argv[2] ?? 'site'
const port = process.env.PORT ?? 5173
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.json': 'application/json' }
const headers = { ...JSON.parse(await readFile('site/staticwebapp.config.json', 'utf8')).globalHeaders }
headers['Content-Security-Policy'] = headers['Content-Security-Policy'].replace('; upgrade-insecure-requests', '')
delete headers['Strict-Transport-Security']

createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname)).replace(/^[\\/]+/, '') || 'index.html'
    if (path.split(sep).includes('..')) throw new Error('outside root')
    const body = await readFile(join(root, path))
    res.writeHead(200, { ...headers, 'Content-Type': types[extname(path)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' }).end(body)
  } catch {
    res.writeHead(404, headers).end('Not found')
  }
}).listen(port, '127.0.0.1', () => console.log(`Serving ${root} at http://localhost:${port}`))
