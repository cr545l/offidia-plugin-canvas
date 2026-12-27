// ---- Data format ------------------------------------------------------------------------------------
// Block data: { v: 1, bg: 'dots', els: [...] }, bottom element first. One block holds 256 KB at most, so ink is packed:
//   ink    [kind, color, width, x, y, "points"]   kind 's' pen, 'h' highlighter; x, y in 1/10 units
//          "points": pressure of the first point, then dx dy pressure for each next one (see packPoints)
//   other  { k, id, x, y, … }   k: r rectangle, e ellipse, d diamond, n sticky note, t text, l line, a arrow
//          shapes: w, h, c color, s size, f filled, d dashed, t label · text: t, fs · lines: x2, y2, a / b = id of the shape at each end
// In memory every element is an immutable object with an id; ink has pts = [x, y, pressure, …].
const FORMAT = 1
const LIMIT = 250000 // offidia refuses block data over 256,000 characters
const Q = 10
const BACKGROUNDS = ['dots', 'grid', 'lines', 'plain']
const COLOR_COUNT = 8
const B64 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'
const B64_AT = new Map([...B64].map((c, i) => [c, i]))

const num = (v, d = 0) => (Number.isFinite(v) ? Math.max(-1e7, Math.min(1e7, v)) : d)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const r1 = (v) => Math.round(v * 10) / 10
const newId = () => Math.random().toString(36).slice(2, 8).padEnd(6, '0')
const isInk = (el) => el.k === 's' || el.k === 'h'
const isLine = (el) => el.k === 'l' || el.k === 'a'
const isBox = (el) => el.k === 'r' || el.k === 'e' || el.k === 'd' || el.k === 'n'

/** One signed integer: zigzag, then 5 bits per character (the 6th bit says more follow) */
function packInt(n) {
  let z = n < 0 ? -n * 2 - 1 : n * 2, s = ''
  while (z >= 32) { s += B64[32 + (z % 32)]; z = Math.floor(z / 32) }
  return s + B64[z]
}
function packPoints(pts) {
  let px = Math.round(pts[0] * Q), py = Math.round(pts[1] * Q)
  const pr = (p) => B64[clamp(Math.round(p * 63), 0, 63)]
  let s = pr(pts[2])
  for (let i = 3; i < pts.length; i += 3) {
    const x = Math.round(pts[i] * Q), y = Math.round(pts[i + 1] * Q)
    s += packInt(x - px) + packInt(y - py) + pr(pts[i + 2])
    px = x; py = y
  }
  return s
}
/** Back to [x, y, pressure, …]. Damaged text gives the points before the damage, or null when there are none */
function unpackPoints(x0, y0, s) {
  if (typeof s !== 'string' || !s) return null
  let i = 0, bad = false
  const ch = () => { const v = B64_AT.get(s[i++]); if (v === undefined) bad = true; return v || 0 }
  const int = () => {
    let z = 0, m = 1, v
    do { v = ch(); z += (v % 32) * m; m *= 32 } while (v >= 32 && !bad && m < 1e12)
    return z % 2 ? -(z + 1) / 2 : z / 2
  }
  let x = Math.round(x0), y = Math.round(y0)
  const pts = [x / Q, y / Q, ch() / 63]
  if (bad) return null
  while (i < s.length) { x += int(); y += int(); const p = ch() / 63; if (bad) break; pts.push(x / Q, y / Q, p) }
  return pts
}

function packEl(el) {
  if (isInk(el)) return [el.k, el.c, r1(el.w), Math.round(el.pts[0] * Q), Math.round(el.pts[1] * Q), packPoints(el.pts)]
  const o = { k: el.k, id: el.id, x: r1(el.x), y: r1(el.y) }
  if (isBox(el)) { o.w = r1(el.w); o.h = r1(el.h) }
  if (isLine(el)) { o.x2 = r1(el.x2); o.y2 = r1(el.y2); if (el.a) o.a = el.a; if (el.b) o.b = el.b }
  if (el.k === 't') o.fs = r1(el.fs)
  else if (el.s) o.s = el.s
  if (el.c) o.c = el.c
  if (el.f) o.f = 1
  if (el.d) o.d = 1
  if (el.t) o.t = el.t
  return o
}
/** One stored element → the in-memory form, or null. Documents can come from anywhere: every field is checked. */
function unpackEl(v) {
  const color = (c) => (Number.isInteger(c) && c >= 0 && c < COLOR_COUNT ? c : 0)
  if (Array.isArray(v)) {
    const [k, c, w, x, y, s] = v
    if (k !== 's' && k !== 'h') return null
    const pts = unpackPoints(num(x), num(y), s)
    return pts && { k, id: newId(), c: color(c), w: clamp(num(w, 4), 0.2, 400), pts }
  }
  if (!v || typeof v !== 'object') return null
  const el = { k: v.k, id: typeof v.id === 'string' && /^[\w-]{1,24}$/.test(v.id) ? v.id : newId(), x: num(v.x), y: num(v.y), c: color(v.c) }
  const text = typeof v.t === 'string' ? v.t.slice(0, 20000) : ''
  if (v.k === 't') return text ? { ...el, fs: clamp(num(v.fs, 20), 2, 800), t: text } : null
  const more = { s: clamp(Math.round(num(v.s)), 0, 3), d: v.d ? 1 : 0, t: text }
  if (isBox(el)) return { ...el, w: Math.max(1, num(v.w, 100)), h: Math.max(1, num(v.h, 100)), f: v.f ? 1 : 0, ...more }
  if (isLine(el)) return { ...el, x2: num(v.x2), y2: num(v.y2), a: typeof v.a === 'string' ? v.a : '', b: typeof v.b === 'string' ? v.b : '', ...more }
  return null
}

const packCache = new WeakMap() // elements are immutable, so each is packed once
function packed(el) {
  let p = packCache.get(el)
  if (!p) { const v = packEl(el); p = { v, size: JSON.stringify(v).length + 1 }; packCache.set(el, p) }
  return p
}
const sceneSize = (els) => els.reduce((n, el) => n + packed(el).size, 40)
const packScene = (bg, els) => ({ v: FORMAT, bg, els: els.map((el) => packed(el).v) })
/** newer: written by a later version of this plugin. It is shown read-only so nothing it holds is lost. */
function unpackScene(data) {
  const d = data && typeof data === 'object' ? data : {}, seen = new Set(), els = []
  for (const v of Array.isArray(d.els) ? d.els : []) {
    const el = unpackEl(v)
    if (!el) continue
    if (seen.has(el.id)) el.id = newId()
    seen.add(el.id)
    els.push(el)
  }
  return { bg: BACKGROUNDS.includes(d.bg) ? d.bg : 'dots', els, newer: num(d.v, 1) > FORMAT }
}
