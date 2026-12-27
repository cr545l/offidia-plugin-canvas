// Canvas inside a real offidia, driven with a mouse, a pen (with pressure) and fingers.
//   OFFIDIA_HTML=<built offidia.html> OFFIDIA_PLAYWRIGHT=<folder of playwright-core> node tests/e2e.mjs [name …]
// Scenarios are independent and run side by side, each in its own browser context. SHOTS=<folder> keeps screenshots.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const { OFFIDIA_HTML, OFFIDIA_PLAYWRIGHT = 'playwright-core', OFFIDIA_CHROMIUM, SHOTS } = process.env
if (!OFFIDIA_HTML) { console.error('Set OFFIDIA_HTML to a built offidia.html'); process.exit(3) }
const { chromium } = createRequire(import.meta.url)(OFFIDIA_PLAYWRIGHT)
const bundle = JSON.parse(readFileSync(new URL('../dist/canvas.json', import.meta.url), 'utf8'))
const dir = mkdtempSync(join(tmpdir(), 'canvas-e2e-'))

// An empty document, and a way to call offidia's own functions
let html = readFileSync(OFFIDIA_HTML, 'utf8')
{ const i = html.indexOf('id="offidia-doc">') + 17; html = html.slice(0, i) + '\n' + html.slice(html.indexOf('</script>', i)) }
{ const j = html.lastIndexOf('boot()\n})();'); if (j < 0) throw new Error('boot() not found'); html = html.slice(0, j) + 'window.__ev = (s) => eval(s)\n' + html.slice(j) }
const file = join(dir, 'offidia.html'); writeFileSync(file, html)
const bundleFile = join(dir, 'canvas.json'); writeFileSync(bundleFile, JSON.stringify(bundle))

let passed = 0, failed = 0
async function open(browser, name, { touch = false, page: pageType = true, lang = 'en-US', viewport = { width: 1300, height: 900 } } = {}) {
  const cx = await browser.newContext({ viewport, hasTouch: touch, locale: lang, reducedMotion: 'reduce' })
  await cx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {})
  await cx.addInitScript(() => { delete window.showOpenFilePicker; try { delete Window.prototype.showOpenFilePicker } catch { /* fine */ } })
  const page = await cx.newPage(); page.setDefaultTimeout(8000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && /플러그인 오류|offidia-plugin/.test(m.text())) errors.push(m.text()) })
  await page.goto(pathToFileURL(file).href); await page.waitForFunction(() => !!window.offidia)
  await page.evaluate(() => window.offidia.setMode('edit')); await page.waitForSelector('body.editing')
  await page.keyboard.press('Control+,'); await page.locator('.st-item[data-page="plugins"]').click()
  await page.locator('.st-sec-end button').last().click()
  const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.locator('.menu .item').first().click()])
  await chooser.setFiles(bundleFile)
  await page.locator('.plg-review').waitFor(); await page.locator('.modal .acts button').last().click()
  await page.waitForFunction(() => window.__ev('PLR.hosts.get("canvas")?.ready === true'))
  for (let i = 0; i < (viewport.width < 600 ? 2 : 1); i++) { await page.keyboard.press('Escape'); await page.waitForTimeout(150) } // a phone goes back to the list first
  const T = { page, cx, errors, cdp: await cx.newCDPSession(page) }
  T.ok = (cond, what, got) => { if (cond) passed++; else failed++; console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}: ${what}${cond || got === undefined ? '' : ' :: ' + JSON.stringify(got)?.slice(0, 600)}`) }
  T.block = () => page.evaluate(() => window.__ev(`(() => { for (const p of S.doc.pages) for (const b of p.blocks || []) if (b.type === 'plugin') return JSON.parse(JSON.stringify(b)); return null })()`))
  T.els = async () => (await T.block()).data.els
  T.shot = (n) => (SHOTS ? page.screenshot({ path: join(SHOTS, `${name}-${n}.png`) }) : null)
  T.wait = async (f, what) => { let v; for (let i = 0; i < 60; i++) { v = await T.els(); if (f(v)) break; await page.waitForTimeout(50) } T.ok(f(v), what, v); return v }
  if (pageType) await page.evaluate(() => window.__ev(`(() => { const d = PLR.hosts.get('canvas').blocks.canvas; const pg = { b: null }; commit(() => { curPage().blocks = [newBlock('plugin', { plugin: 'canvas', kind: 'canvas', full: true, data: cloneJson(d.data) })] }) })()`))
  else await page.evaluate(() => window.__ev(`commit(() => { curPage().blocks = [newBlock('plugin', { plugin: 'canvas', kind: 'drawing', data: {} }), newBlock('p', { html: 'after' })] })`))
  await page.locator('.plg-frame[data-ctx="block"]').waitFor()
  T.f = page.frameLocator('.plg-frame[data-ctx="block"]')
  await T.f.locator('.cv canvas.base').waitFor(); await page.waitForTimeout(150)
  const place = async () => { T.box = await T.f.locator('.cv').boundingBox() }
  await place(); T.place = place
  T.at = (x, y) => [T.box.x + x, T.box.y + y]
  T.tool = (n) => T.f.locator(`[data-tool="${n}"]`).click()
  T.drag = async (pts, { mods = [] } = {}) => { for (const m of mods) await page.keyboard.down(m); await page.mouse.move(...T.at(...pts[0])); await page.mouse.down(); for (const p of pts.slice(1)) await page.mouse.move(...T.at(...p), { steps: 2 }); await page.mouse.up(); for (const m of mods) await page.keyboard.up(m) }
  T.click = (x, y, o) => page.mouse.click(...T.at(x, y), o)
  T.leave = () => page.mouse.move(5, 5)
  T.pen = async (pts, buttons = 1) => {
    const ev = (type, [x, y, p], b) => T.cdp.send('Input.dispatchMouseEvent', { type, x: T.box.x + x, y: T.box.y + y, button: type === 'mouseMoved' ? 'none' : 'left', buttons: b, clickCount: 1, pointerType: 'pen', force: p })
    await ev('mousePressed', pts[0], buttons); for (const p of pts.slice(1)) await ev('mouseMoved', p, buttons); await ev('mouseReleased', pts.at(-1), 0)
  }
  T.touch = (type, pts) => T.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x: T.box.x + x, y: T.box.y + y, id })) })
  T.zoom = () => T.f.locator('.pct').textContent()
  return T
}
const wave = (x, y, n = 14, p = 0.5) => Array.from({ length: n }, (_, i) => [x + i * 11, y + Math.sin(i / 1.4) * 25, typeof p === 'function' ? p(i / n) : p])

const scenarios = {
  async ink(b) {
    const T = await open(b, 'ink')
    T.ok(T.box.width > 950 && T.box.height > 500 && T.box.y + T.box.height < 900, 'a canvas page uses the width of the window', T.box)
    await T.drag(wave(300, 300)); await T.leave()
    let els = await T.wait((e) => e.length === 1, 'a stroke is saved when the pointer leaves')
    T.ok(els[0][0] === 's' && els[0][5].length < 200, 'ink is packed', els[0])
    await T.drag(wave(300, 400)); await T.drag(wave(300, 500)); await T.leave()
    await T.wait((e) => e.length === 3, 'three strokes')
    await T.click(900, 300); await T.leave(); await T.wait((e) => e.length === 4, 'a click makes a dot')
    await T.page.mouse.move(...T.at(500, 560)); await T.page.keyboard.press('Control+z'); await T.page.keyboard.press('Control+z'); await T.leave()
    await T.wait((e) => e.length === 2, 'Ctrl+Z inside the frame takes back one stroke at a time')
    await T.page.keyboard.press('Control+Shift+z'); await T.wait((e) => e.length === 3, 'redo, saved after the pause')
    await T.page.evaluate(() => window.__ev('undo()')); const n = (await T.els()).length
    T.ok(n !== 3, 'offidia’s own undo changes the drawing', n)
    await T.drag(wave(700, 300)); await T.leave(); await T.wait((e) => e.length === n + 1, 'drawing goes on from what offidia restored')
    await T.tool('highlighter'); await T.drag(wave(300, 300)); await T.leave(); await T.wait((e) => e.at(-1)[0] === 'h', 'highlighter')
    await T.shot('strokes')
    await T.tool('eraser'); await T.drag([[290, 250], [320, 350]]); await T.leave(); await T.wait((e) => e.length <= n, 'the eraser removes the strokes it touches')
    const before = await T.els()
    await T.page.evaluate(() => window.offidia.setMode('view')); await T.page.waitForTimeout(200)
    T.ok(!(await T.f.locator('.cv-tools').isVisible()), 'view mode hides the tools')
    await T.drag(wave(300, 520)); await T.leave(); await T.page.waitForTimeout(200)
    T.ok(JSON.stringify(await T.els()) === JSON.stringify(before), 'view mode does not change the drawing')
    return T
  },
  async pen(b) {
    const T = await open(b, 'pen', { touch: true })
    await T.pen(wave(200, 300, 25, (k) => 0.05 + 0.95 * k)); await T.leave()
    const [el] = await T.wait((e) => e.length === 1, 'a pen stroke')
    const A = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_', first = A.indexOf(el[5][0]), last = A.indexOf(el[5].at(-1))
    T.ok(last - first > 25, 'pressure is recorded', [first, last])
    await T.shot('pressure')
    await T.touch('touchStart', [[600, 400]]); await T.touch('touchMove', [[650, 430]]); await T.touch('touchMove', [[700, 460]]); await T.touch('touchEnd', [])
    await T.page.waitForTimeout(900)
    T.ok((await T.els()).length === 1, 'after a pen was used, one finger moves the canvas instead of drawing')
    await T.f.locator('button[aria-label="Draw with a finger"]').click()
    await T.touch('touchStart', [[600, 400]]); await T.touch('touchMove', [[650, 430]]); await T.touch('touchMove', [[700, 460]]); await T.touch('touchEnd', [])
    await T.wait((e) => e.length === 2, 'unless drawing with a finger is on')
    const z = await T.zoom()
    await T.touch('touchStart', [[500, 400]]); await T.touch('touchStart', [[500, 400], [600, 400]])
    for (let i = 1; i <= 5; i++) await T.touch('touchMove', [[500 - i * 20, 400], [600 + i * 20, 400]])
    await T.touch('touchEnd', []); await T.page.waitForTimeout(900)
    T.ok(parseInt(await T.zoom()) > parseInt(z) * 2, 'two fingers zoom', [z, await T.zoom()])
    T.ok((await T.els()).length === 2, 'and leave no mark')
    await T.f.locator('button[aria-label="Zoom to 100%"]').click()
    await T.pen([[200, 540, 0.5], [260, 540, 0.5]]); await T.leave(); await T.wait((e) => e.length === 3, 'one more stroke')
    // CDP cannot press the eraser end (button 5, buttons 32), so these events are made in the frame
    await T.f.locator('canvas.base').evaluate((c) => { const r = c.getBoundingClientRect(), ev = (type, y, button, buttons) => c.dispatchEvent(new PointerEvent(type, { pointerId: 77, pointerType: 'pen', clientX: r.left + 230, clientY: r.top + y, button, buttons, pressure: 0.5, bubbles: true })); ev('pointerdown', 500, 5, 32); ev('pointermove', 540, -1, 32); ev('pointermove', 580, -1, 32); ev('pointerup', 580, 5, 0) }); await T.leave()
    await T.wait((e) => e.length === 2, 'the eraser end of the pen erases')
    return T
  },
  async diagram(b) {
    const T = await open(b, 'diagram')
    await T.tool('rect'); await T.drag([[200, 200], [360, 290]]); await T.page.keyboard.press('Enter'); await T.page.keyboard.type('Start'); await T.page.keyboard.press('Escape')
    await T.tool('diamond'); await T.drag([[600, 200], [800, 340]]); await T.page.mouse.dblclick(...T.at(700, 270)); await T.page.keyboard.insertText('확인할까요?'); await T.page.keyboard.press('Escape')
    await T.tool('arrow'); await T.drag([[280, 245], [700, 270]]); await T.leave()
    let els = await T.wait((e) => e.length === 3 && e[2].k === 'a', 'two shapes and an arrow')
    const [r, d, a] = els
    T.ok(r.t === 'Start' && d.t === '확인할까요?', 'labels, also Korean', [r.t, d.t])
    T.ok(a.a === r.id && a.b === d.id, 'the arrow is attached at both ends', a)
    T.ok((await T.block()).snap.text === 'Start\n확인할까요?', 'offidia can search the labels', (await T.block()).snap)
    await T.shot('attached')
    await T.page.keyboard.press('Escape'); await T.drag([[220, 201], [220, 401]]); await T.leave()
    els = await T.wait((e) => e[0].y > 380, 'a shape moves'); T.ok(els[2].a === r.id, 'and the arrow stays attached')
    await T.shot('moved')
    const box = [els[0].w, els[0].h]
    await T.drag([[366, 496], [420, 560]]); await T.leave(); els = await T.wait((e) => e[0].w > box[0] + 30, 'a corner handle resizes')
    await T.page.keyboard.press('Delete'); els = await T.wait((e) => e.length === 2, 'Delete removes it')
    T.ok(!els[1].a && els[1].b === d.id && els[1].x > 200, 'the arrow keeps its place without the shape', els[1])
    await T.page.keyboard.press('Control+a'); await T.page.keyboard.press('Control+d'); els = await T.wait((e) => e.length === 4, 'duplicate')
    T.ok(els[3].b === els[2].id, 'the copied arrow is attached to the copied shape')
    await T.page.keyboard.press('Control+x'); await T.wait((e) => e.length === 2, 'cut')
    await T.page.mouse.move(...T.at(400, 540)); await T.page.keyboard.press('Control+v'); els = await T.wait((e) => e.length === 4, 'paste')
    T.ok(els[3].b === els[2].id, 'still attached after paste')
    return T
  },
  async text(b) {
    const T = await open(b, 'text')
    let els
    await T.tool('note'); await T.click(800, 400); await T.page.keyboard.type('A sticky note that is long enough to need several lines of text, so it has to grow taller than it was at first. '.repeat(2)); await T.page.keyboard.press('Escape')
    els = await T.wait((e) => e.at(-1)?.k === 'n' && e.at(-1).h > 150, 'a sticky note grows with its text')
    await T.tool('text'); await T.click(200, 540); await T.page.keyboard.type('Free text'); await T.click(500, 580)
    els = await T.wait((e) => e.at(-1)?.t === 'Free text', 'free text, kept by a click elsewhere')
    await T.shot('all')
    await T.page.keyboard.press('Escape'); await T.tool('lasso'); await T.drag([[160, 500], [420, 500], [420, 590], [160, 590], [160, 502]]); await T.page.keyboard.press('Delete')
    await T.wait((e) => e.length === els.length - 1 && !e.some((x) => x.t === 'Free text'), 'the lasso selects what it goes around')
    return T
  },
  async view(b) {
    const T = await open(b, 'view')
    await T.drag(wave(300, 300)); await T.leave(); const [a] = await T.wait((e) => e.length === 1, 'a stroke')
    await T.page.mouse.move(...T.at(600, 300)); await T.page.mouse.wheel(0, 200); await T.page.waitForTimeout(100)
    await T.drag(wave(300, 300)); await T.leave(); let els = await T.wait((e) => e.length === 2, 'another after scrolling')
    T.ok(Math.abs(els[1][4] - a[4] - 2000) < 30, 'the wheel moves the canvas', [a[4], els[1][4]])
    await T.page.mouse.move(...T.at(300, 300)); await T.page.keyboard.down('Control'); await T.page.mouse.wheel(0, -100); await T.page.keyboard.up('Control'); await T.page.waitForTimeout(100)
    T.ok(parseInt(await T.zoom()) > 120, 'Ctrl+wheel zooms', await T.zoom())
    await T.page.keyboard.press('Shift+1'); await T.page.waitForTimeout(100); T.ok(parseInt(await T.zoom()) <= 100, 'Shift+1 shows everything', await T.zoom())
    await T.f.locator('button[aria-label^="Background"]').click(); await T.leave(); await T.page.waitForTimeout(100)
    T.ok((await T.block()).data.bg === 'grid', 'background')
    await T.page.emulateMedia({ colorScheme: 'dark' }); await T.page.waitForTimeout(300)
    T.ok(await T.f.locator('.sw').first().evaluate((x) => x.style.getPropertyValue('--c')) === '#e3e2e0', 'dark mode changes the ink'); await T.shot('dark')
    await T.f.locator('button[aria-label="Copy as image"]').click()
    const types = await T.page.evaluate(async () => { const [i] = await navigator.clipboard.read(); return [i.types, await (await i.getType('text/html')).text()] }).catch((e) => [String(e), ''])
    T.ok(/<img src="data:image\/png/.test(types[1]), 'copy as image', types[0])
    // reload keeps everything
    const saved = JSON.stringify((await T.block()).data)
    await T.page.evaluate(() => window.__ev('renderAll()')); T.ok(JSON.stringify((await T.block()).data) === saved, 'normalizing the document keeps the data')
    return T
  },
  async inline(b) {
    const T = await open(b, 'inline', { page: false, touch: true, lang: 'ko-KR' })
    T.ok(Math.abs(T.box.height - 420) < 2 && T.box.width < 800, 'a drawing inside a page', T.box)
    T.ok(await T.f.locator('button[aria-label="펜 (P)"]').count() === 1, 'in the app language')
    await T.touch('touchStart', [[300, 200]]); await T.touch('touchMove', [[300, 150]]); await T.touch('touchEnd', []); await T.page.waitForTimeout(900)
    T.ok(!(await T.block()).data.els, 'a swipe over it does not draw')
    await T.place(); await T.touch('touchStart', [[300, 200]]); await T.touch('touchEnd', []); await T.page.waitForTimeout(100)
    await T.touch('touchStart', [[200, 200]]); await T.touch('touchMove', [[250, 230]]); await T.touch('touchMove', [[300, 200]]); await T.touch('touchEnd', [])
    await T.wait((e) => e?.length === 1, 'after a tap a finger draws')
    await T.shot('inline')
    await T.page.evaluate(() => window.__ev(`(() => { const b = curPage().blocks[0]; commit(() => { b.height = 600 }) })()`)); await T.page.waitForTimeout(300); await T.place()
    T.ok(Math.abs(T.box.height - 600) < 3, 'the block height can be dragged', T.box)
    return T
  },
  async menus(b) {
    const T = await open(b, 'menus', { page: false }), { page } = T
    const kinds = () => page.evaluate(() => window.__ev("S.doc.pages.flatMap((p) => (p.blocks || []).filter((b) => b.type === 'plugin').map((b) => b.kind + (b.full ? ':full' : '') + ':' + (b.data?.els?.length || 0)))"))
    await page.locator('.blk .txt[contenteditable="true"]').last().click(); await page.keyboard.press('End'); await page.keyboard.press('Enter')
    await page.keyboard.type('/drawing'); await page.waitForTimeout(250); await page.keyboard.press('Enter'); await page.waitForTimeout(400)
    T.ok((await kinds()).filter((k) => k.startsWith('drawing')).length === 2, '/drawing adds a drawing', await kinds())
    // copy as image → paste into the page
    await T.drag(wave(200, 200)); await T.f.first().locator('button[aria-label="Copy as image"]').first().click()
    await page.locator('.blk .txt[contenteditable="true"]', { hasText: 'after' }).click(); await page.keyboard.press('End'); await page.keyboard.press('Enter'); await page.keyboard.press('Control+v'); await page.waitForTimeout(500)
    T.ok(await page.evaluate(() => window.__ev("curPage().blocks.some((b) => b.type === 'image')")), 'the copied image pastes into a page', await page.evaluate(() => window.__ev("curPage().blocks.map((b) => b.type)")))
    // the canvas page, and leaving it right after a stroke
    await page.evaluate(() => { window.__home = window.__ev('S.pageId'); window.__ev("plgNewPluginPage('canvas', 'canvas')") })
    await page.waitForFunction(() => document.querySelector('.plg-full .plg-frame')); await T.f.locator('.cv.page').waitFor(); await page.waitForTimeout(200); await T.place()
    await T.shot('new-page')
    await T.drag(wave(300, 300)); await page.locator('.crumbs, .main').first().hover({ position: { x: 5, y: 5 } }); await page.evaluate(() => window.__ev('go(window.__home)')); await page.waitForTimeout(400)
    T.ok((await kinds()).includes('canvas:full:1'), 'a stroke drawn just before leaving the page is kept', await kinds())
    return T
  },
  async phone(b) {
    const T = await open(b, 'phone', { touch: true, viewport: { width: 390, height: 800 } })
    T.ok(T.box.width > 340 && T.box.height >= 420, 'uses the width of a phone', T.box)
    await T.touch('touchStart', [[100, 250]]); for (let i = 1; i < 8; i++) await T.touch('touchMove', [[100 + i * 20, 250 + (i % 2) * 20]]); await T.touch('touchEnd', [])
    await T.wait((e) => e.length === 1, 'a finger draws')
    await T.shot('page')
    return T
  },
  async limits(b) {
    const T = await open(b, 'limits')
    const fill = (n) => T.page.evaluate((k) => window.__ev(`commit(() => { const S0 = 'V' + '21V'.repeat(33); curPage().blocks[0].data = { v: 1, bg: 'plain', els: Array.from({ length: ${k} }, (_, i) => ['s', i % 8, 3.5, (i % 60) * 180, Math.floor(i / 60) * 220, S0]) } })`), n)
    await fill(1950); await T.page.waitForTimeout(600)
    const used = await T.f.locator('.cv-used').textContent(); T.ok(parseInt(used) > 85, 'shows how full it is', used)
    await T.shot('many')
    const ms = await T.f.locator('.cv').evaluate(() => { fitView(); paint(); const t = performance.now(); for (let i = 0; i < 5; i++) { paint(); ui_flush() } return (performance.now() - t) / 5; function ui_flush() { document.querySelector('canvas.base').getContext('2d').getImageData(0, 0, 1, 1) } })
    T.ok(ms < 150, 'painting all 1950 strokes stays quick even without a GPU', ms); console.log(`     limits: ${ms.toFixed(0)} ms to paint everything`)
    const t0 = Date.now(); await T.page.mouse.move(...T.at(600, 400)); for (let i = 0; i < 20; i++) { await T.page.mouse.wheel(0, 40); await T.page.waitForTimeout(16) } console.log(`     limits: 20 scroll steps over ${1950} strokes in ${Date.now() - t0} ms`)
    await fill(2002); await T.page.waitForTimeout(500); await T.tool('pen')
    let before = (await T.els()).length
    for (let i = 0; i < 5; i++) await T.drag(wave(300, 200 + i * 20, 40))
    await T.leave(); await T.page.waitForTimeout(900)
    const data = (await T.block()).data
    T.ok(data && data.els.length >= before && JSON.stringify(data).length < 256000, 'a full canvas keeps its data and stays under the limit', [before, data?.els?.length, JSON.stringify(data).length])
    T.ok(await T.page.locator('.toast', { hasText: 'full' }).count() > 0, 'and says so')
    return T
  },
  async newer(b) {
    const T = await open(b, 'newer')
    await T.page.evaluate(() => window.__ev(`commit(() => { curPage().blocks[0].data = { v: 9, els: [['s', 0, 3, 100, 100, 'V22V']], future: 1 } })`)); await T.page.waitForTimeout(300)
    await T.drag(wave(300, 300)); await T.leave(); await T.page.waitForTimeout(300)
    T.ok((await T.block()).data.future === 1, 'a drawing from a newer version is not overwritten')
    return T
  },
}

const only = process.argv.slice(2), browser = await chromium.launch({ headless: true, ...(OFFIDIA_CHROMIUM ? { executablePath: OFFIDIA_CHROMIUM } : {}) })
await Promise.all(Object.entries(scenarios).filter(([n]) => !only.length || only.includes(n)).map(async ([n, run]) => {
  try { const t0 = Date.now(), T = await run(browser); console.log(`     ${n}: ${((Date.now() - t0) / 1000).toFixed(0)} s`); T.ok(!T.errors.length, 'no errors', T.errors) } catch (e) { failed++; console.log(`FAIL ${n}: ${e.stack.split('\n').slice(0, 6).join('\n')}`) }
}))
await browser.close()
rmSync(dir, { recursive: true, force: true })
console.log(`# pass=${passed} fail=${failed}`)
process.exit(failed ? 1 : 0)
