// Builds one self-contained HTML file of WizTome (opening on the PM Playbook)
// that works with no network and no server: just open it in a browser.
//
//   npm run build:offline  ->  offline/WizTome-PM-Playbook.html
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const dist = join(root, 'dist-single')
const outDir = join(root, 'offline')
const outFile = join(outDir, 'WizTome-PM-Playbook.html')

execSync('npx vite build --mode single', { cwd: root, stdio: 'inherit' })

let html = readFileSync(join(dist, 'index.html'), 'utf8')
const assets = join(dist, 'assets')
const files = readdirSync(assets)
const js = files.filter((f) => f.endsWith('.js'))
const css = files.filter((f) => f.endsWith('.css'))
if (js.length !== 1 || css.length !== 1) {
  throw new Error(`Expected exactly one JS and one CSS file, got: ${files.join(', ')}`)
}

const jsText = readFileSync(join(assets, js[0]), 'utf8').replace(/<\/script/gi, '<\\/script')
const cssText = readFileSync(join(assets, css[0]), 'utf8').replace(/<\/style/gi, '<\\/style')

// Use function replacers so `$` sequences in the bundle are not treated as patterns.
html = html
  .replace(/<link rel="icon"[^>]*>\s*/g, '')
  .replace(/<link rel="manifest"[^>]*>\s*/g, '')
  .replace(/<link rel="apple-touch-icon"[^>]*>\s*/g, '')
  .replace(/<script type="module" crossorigin src="[^"]+"><\/script>/, () => '')
  .replace(/<link rel="stylesheet" crossorigin href="[^"]+">/, () => `<style>${cssText}</style>`)
  .replace('</body>', () => `<script type="module">${jsText}</script>\n</body>`)
  .replace(/<title>[^<]*<\/title>/, '<title>PM Playbook: Hooked × No Rules Rules (offline)</title>')

if (/src="\.\/assets|href="\.\/assets/.test(html)) throw new Error('An asset reference was left un-inlined')

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, html)
console.log(`\nWrote ${outFile} (${(Buffer.byteLength(html) / 1024).toFixed(0)} KB)`)
