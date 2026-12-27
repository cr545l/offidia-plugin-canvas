// The parts without a screen: the data format and the geometry.   node --test tests/unit.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const src = ['10-codec', '20-geometry'].map((f) => readFileSync(new URL(`../src/${f}.js`, import.meta.url), 'utf8')).join('\n')
const M = new Function(src + '\nreturn { packPoints, unpackPoints, packScene, unpackScene, sceneSize, simplify, sampleCurve, traceInk, edgePoint, lineEnds, freeLines, hits, lassoHits, scaleEl, cloneEls, LIMIT }')()
const box = (id, x, y, w, h, k = 'r', more = {}) => ({ k, id, x, y, w, h, c: 0, s: 1, f: 0, d: 0, t: '', ...more })
const line = (more) => ({ k: 'a', id: 'l', x: 0, y: 0, x2: 0, y2: 0, a: '', b: '', c: 0, s: 1, d: 0, t: '', ...more })
const ids = (...e) => new Map(e.map((x) => [x.id, x]))
const noText = () => ({ w: 0, h: 0 })
/** A letter-sized wavy stroke */
const letter = (x, y, n = 40, d = 1) => { const p = []; for (let i = 0; i < n; i += d) p.push(x + i * 0.6 + Math.sin(i / 3) * 4, y + Math.sin(i / 4) * 12, 0.5 + 0.2 * Math.sin(i / 9)); return p }

test('points survive packing, also negative and far apart', () => {
  const pts = [-12345.6, 98765.4, 0, -12345.7, 98765.4, 1, 500000.1, -300000.2, 0.5]
  const back = M.unpackPoints(-123456, 987654, M.packPoints(pts))
  assert.equal(back.length, pts.length)
  pts.forEach((v, i) => assert.ok(Math.abs(v - back[i]) <= (i % 3 === 2 ? 0.01 : 0.051), `${i}: ${v} ${back[i]}`))
})
test('a scene is the same after saving, loading and saving again', () => {
  const els = [{ k: 's', id: 'i', c: 2, w: 3.5, pts: letter(10, 10) }, box('a1', 1, 2, 30, 40, 'n', { t: '메모\n둘', c: 4 }), line({ a: 'a1', x2: 90, y2: 50 }), { k: 't', id: 't1', x: 5, y: 6, c: 0, fs: 20, t: 'Hi' }]
  const once = JSON.stringify(M.packScene('grid', els)), twice = M.unpackScene(JSON.parse(once))
  assert.equal(JSON.stringify(M.packScene(twice.bg, twice.els)), once)
  assert.ok(M.sceneSize(els) >= once.length && M.sceneSize(els) < once.length + 40)
})
test('damaged data does not throw and drops only what it cannot read', () => {
  for (const d of [null, 5, 'x', [], {}, { els: 5 }]) assert.deepEqual(M.unpackScene(d).els, [])
  const r = M.unpackScene({ v: 1, bg: 'no', els: [null, 7, [], ['s'], ['s', 0, 3, 0, 0, '!!'], ['x', 0, 1, 0, 0, '0'], { k: 'z' }, { k: 't' }, { k: 'r', id: '<b>', x: 'a', y: NaN, w: -5, c: 99 }, { k: 'r', id: 'q' }, { k: 'r', id: 'q' }, ['s', 99, 'w', 0, 0, 'V']] })
  assert.equal(r.els.length, 4)
  assert.equal(new Set(r.els.map((e) => e.id)).size, 4)
  assert.equal(r.els[0].c, 0); assert.equal(r.els[0].w, 1); assert.equal(r.bg, 'dots')
  assert.equal(M.unpackScene({ v: 2, els: [] }).newer, true)
  assert.equal(M.unpackPoints(0, 0, 'V21V2').length, 6) // cut off in the middle: the points before stay
})
test('simplify keeps the shape within the tolerance with far fewer points', () => {
  const p = letter(0, 0, 200, 0.2), s = M.simplify(p, 0.2, 3) // about one point per unit, as a pen gives
  assert.ok(s.length < p.length / 8, `${s.length / 3} of ${p.length / 3}`)
  const c = M.sampleCurve(s, 0.3)
  let worst = 0
  for (let i = 0; i < p.length; i += 3) { let d = Infinity; for (let j = 0; j < c.length; j += 3) d = Math.min(d, Math.hypot(p[i] - c[j], p[i + 1] - c[j + 1])); worst = Math.max(worst, d) }
  assert.ok(worst < 0.6, 'worst ' + worst)
})
test('capacity: how much handwriting fits', () => {
  const els = Array.from({ length: 200 }, (_, i) => ({ k: 's', id: String(i), c: 0, w: 3.5, pts: M.simplify(letter(i * 30, 0), 0.25, 3.5) }))
  const fits = Math.floor(M.LIMIT / (M.sceneSize(els) / 200))
  console.log(`about ${fits} letter-sized strokes, ${(M.sceneSize(els) / 200).toFixed(0)} characters each`)
  assert.ok(fits > 2000)
})
test('the ink outline winds one way, so overlaps leave no holes', () => {
  const polys = []
  let cur
  const path = { moveTo: (x, y) => { cur = [[x, y]] }, lineTo: (x, y) => cur.push([x, y]), closePath: () => polys.push(cur), arc: (x, y, r, a, b, ccw) => { assert.equal(ccw, true); for (let i = 1; i < 16; i++) cur.push([x + r * Math.cos(-i * Math.PI / 8), y + r * Math.sin(-i * Math.PI / 8)]) } }
  M.traceInk(path, { k: 's', w: 8, pts: [0, 0, 0.5, 100, 0, 0.5, 10, 5, 0.5, 100, 12, 0.5] }, 2)
  const area = (p) => p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y }, 0)
  assert.ok(polys.length > 3)
  for (const p of polys) assert.ok(area(p) < 0)
})
test('attached lines meet the edge of each kind of shape and follow it', () => {
  const near = (p, q) => p.forEach((v, i) => assert.ok(Math.abs(v - q[i]) < 1e-6, `${p} ${q}`))
  near(M.edgePoint(box('r', 0, 0, 100, 50), 500, 25, 0), [100, 25])
  near(M.edgePoint(box('e', 0, 0, 100, 50, 'e'), 50, 500, 0), [50, 50])
  near(M.edgePoint(box('d', 0, 0, 100, 100, 'd'), 150, 150, 0), [75, 75])
  const A = box('A', 0, 0, 100, 100), l = line({ a: 'A', b: 'B' })
  near(M.lineEnds(l, ids(A, box('B', 300, 0, 100, 100))), [105, 50, 295, 50])
  near(M.lineEnds(l, ids(A, box('B', 0, 300, 100, 100))), [50, 105, 50, 295])
  const [free] = M.freeLines([l], ids(A, box('B', 300, 0, 100, 100)))
  assert.deepEqual([free.a, free.b, free.x, free.x2], ['', '', 105, 295])
})
test('hits: an empty shape only at its edge, a filled one everywhere', () => {
  const m = new Map(), r = box('r', 0, 0, 100, 100)
  assert.equal(M.hits(r, 50, 50, 4, m, noText), false)
  assert.equal(M.hits(r, 50, 50, 4, m, noText, true), true)
  assert.equal(M.hits(r, 1, 50, 4, m, noText), true)
  assert.equal(M.hits({ ...r, f: 1 }, 50, 50, 4, m, noText), true)
  assert.equal(M.hits({ ...r, k: 'd', f: 1 }, 5, 5, 0, m, noText), false)
  assert.equal(M.lassoHits(r, [[-10, -10], [110, -10], [110, 110], [-10, 110]], m, noText), true)
})
test('copies stay attached only to shapes copied with them', () => {
  const A = box('A', 0, 0, 100, 100), B = box('B', 300, 0, 100, 100), l = line({ a: 'A', b: 'B' }), m = ids(A, B, l)
  const [a, c] = M.cloneEls([A, l], m, 10, 0)
  assert.equal(c.a, a.id); assert.notEqual(a.id, 'A'); assert.equal(c.b, ''); assert.equal(c.x2, 305)
  assert.deepEqual((({ x, w }) => [x, w])(M.scaleEl(A, 100, 0, 2, 1)), [-100, 200])
})
