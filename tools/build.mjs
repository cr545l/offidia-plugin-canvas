#!/usr/bin/env node
// Joins src/*.js (in name order) into main.js and writes dist/canvas.json, the one-file bundle for "Install › From file…".
//   node tools/build.mjs           write main.js and dist/canvas.json
//   node tools/build.mjs --check   fail when they are out of date or the plugin breaks a rule offidia enforces (for CI)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n')
const manifest = JSON.parse(read('manifest.json')), styles = read('styles.css')
const main = '// Canvas: handwriting, diagrams and an infinite canvas for offidia.\n// Generated from src/ by tools/build.mjs. Edit the files there.\n\n'
  + readdirSync(join(ROOT, 'src')).filter((f) => f.endsWith('.js')).sort().map((f) => read('src/' + f).trim()).join('\n\n') + '\n'

const errors = []
if (!/^\d+\.\d+\.\d+$/.test(manifest.version)) errors.push('version must look like 1.0.0')
if (main.length > 2e6) errors.push('main.js is larger than 2 MB')
if (/@import|url\s*\(/i.test(styles)) errors.push('styles.css may not load anything')
for (const [lang, v] of [['en', manifest], ...Object.entries(manifest.locales)]) if (v.name.length > 80 || v.description.length > 500) errors.push(`${lang}: name up to 80 and description up to 500 characters`)
try { new Function(main) } catch (e) { errors.push('main.js does not parse: ' + e.message) }
let dict = null
new Function('offidia', read('src/00-i18n.js'))({ i18n: (d) => { dict = d; return String } })
for (const [lang, words] of Object.entries(dict)) for (const k of Object.keys(dict.en)) if (!words[k]) errors.push(`${lang}: no translation for "${k}"`)
if (errors.length) { console.error(errors.map((e) => '✗ ' + e).join('\n')); process.exit(1) }

const out = { 'main.js': main, 'dist/canvas.json': JSON.stringify({ manifest, main, styles }) + '\n' }
if (process.argv.includes('--check')) {
  const stale = Object.keys(out).filter((p) => !existsSync(join(ROOT, p)) || read(p) !== out[p])
  if (stale.length) { console.error('Out of date (run node tools/build.mjs): ' + stale.join(', ')); process.exit(1) }
  console.log('✓ up to date')
} else {
  mkdirSync(join(ROOT, 'dist'), { recursive: true })
  for (const [p, text] of Object.entries(out)) writeFileSync(join(ROOT, p), text)
  console.log(`✓ main.js ${(main.length / 1024).toFixed(0)} KB, dist/canvas.json`)
}
