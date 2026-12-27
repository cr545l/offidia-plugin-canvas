// ---- Geometry (no DOM) --------------------------------------------------------------------------------
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy
  const t = l ? clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1) : 0
  return Math.hypot(px - ax - t * dx, py - ay - t * dy)
}

/** One piece of the smooth curve through the points, from point i to the next (centripetal Catmull–Rom: no overshoot when the spacing varies). Appends to out */
function curvePiece(pts, i, step, out) {
  const n = pts.length / 3, at = (k) => { const j = clamp(k, 0, n - 1) * 3; return [pts[j], pts[j + 1]] }
  const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2)
  const gap = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])), d1 = gap(p0, p1), d2 = gap(p1, p2), d3 = gap(p2, p3)
  if (d2 < 1e-4) return
  const tangents = (k) => {
    const chord = p2[k] - p1[k]
    return [d1 < 1e-4 ? chord : ((p1[k] - p0[k]) / d1 - (p2[k] - p0[k]) / (d1 + d2)) * d2 + chord, d3 < 1e-4 ? chord : ((p3[k] - p2[k]) / d3 - (p3[k] - p1[k]) / (d2 + d3)) * d2 + chord]
  }
  const [ax, bx] = tangents(0), [ay, by] = tangents(1), steps = clamp(Math.ceil(d2 * d2 / step), 1, 64), pr1 = pts[i * 3 + 2], pr2 = pts[i * 3 + 5]
  for (let s = 1; s <= steps; s++) {
    const t = s / steps, t2 = t * t, t3 = t2 * t, h1 = 2 * t3 - 3 * t2 + 1, h2 = t3 - 2 * t2 + t, h3 = 3 * t2 - 2 * t3, h4 = t3 - t2
    out.push(h1 * p1[0] + h2 * ax + h3 * p2[0] + h4 * bx, h1 * p1[1] + h2 * ay + h3 * p2[1] + h4 * by, pr1 + (pr2 - pr1) * t)
  }
}
function sampleCurve(pts, step) {
  const out = [pts[0], pts[1], pts[2]]
  for (let i = 0; i + 1 < pts.length / 3; i++) curvePiece(pts, i, step, out)
  return out
}
/** Fewer points for the same stroke: starts from its two ends and adds the point that is furthest from the curve, until position and thickness are within tol */
function simplify(pts, tol, width) {
  const n = pts.length / 3
  if (n < 3) return pts.slice()
  const pick = (list) => list.flatMap((i) => [pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2]])
  let keep = [0, n - 1]
  for (let pass = 0; pass < 24; pass++) {
    const cur = pick(keep), next = [0]
    let added = false
    for (let s = 0; s + 1 < keep.length; s++) {
      const a = keep[s], b = keep[s + 1], c = [cur[s * 3], cur[s * 3 + 1], cur[s * 3 + 2]]
      if (b - a > 1) {
        curvePiece(cur, s, Math.max(tol * 2, 0.5), c)
        let worst = tol, at = -1
        for (let i = a + 1; i < b; i++) {
          const x = pts[i * 3], y = pts[i * 3 + 1]
          let d = c.length < 6 ? Math.hypot(x - c[0], y - c[1]) : Infinity
          for (let j = 0; j + 3 < c.length; j += 3) d = Math.min(d, segDist(x, y, c[j], c[j + 1], c[j + 3], c[j + 4]))
          d = Math.max(d, Math.abs(pts[i * 3 + 2] - (cur[s * 3 + 2] + (cur[s * 3 + 5] - cur[s * 3 + 2]) * (i - a) / (b - a))) * width * 0.35)
          if (d > worst) { worst = d; at = i }
        }
        if (at > 0) { next.push(at); added = true }
      }
      next.push(b)
    }
    if (!added) break
    keep = next
  }
  return pick(keep)
}
const inkRadius = (el, p) => (el.k === 'h' ? el.w / 2 : (el.w / 2) * (0.3 + 1.2 * p))

/** Outline of an ink stroke, sent to a path (moveTo, lineTo, arc, closePath). The band and the round joins wind the same way, so a nonzero fill has no holes. */
function traceInk(path, el, step) {
  const c = sampleCurve(el.pts, step), n = c.length / 3, r = (i) => inkRadius(el, c[i * 3 + 2])
  const dot = (i) => { const x = c[i * 3], y = c[i * 3 + 1], q = r(i); path.moveTo(x + q, y); path.arc(x, y, q, 0, Math.PI * 2, true); path.closePath() }
  dot(0)
  if (n < 2) return
  dot(n - 1)
  const left = [], right = []
  let pa = null
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3
    let dx = c[b] - c[a], dy = c[b + 1] - c[a + 1]
    const l = Math.hypot(dx, dy)
    if (l < 1e-6) { if (i && i < n - 1) dot(i); continue }
    dx /= l; dy /= l
    const x = c[i * 3], y = c[i * 3 + 1], q = r(i)
    if (i < n - 1) {
      const ang = Math.atan2(c[i * 3 + 4] - y, c[i * 3 + 3] - x)
      if (pa !== null && Math.abs(Math.atan2(Math.sin(ang - pa), Math.cos(ang - pa))) > 0.4) dot(i)
      pa = ang
    }
    left.push(x - dy * q, y + dx * q); right.push(x + dy * q, y - dx * q)
  }
  if (left.length < 4) return
  path.moveTo(left[0], left[1])
  for (let i = 2; i < left.length; i += 2) path.lineTo(left[i], left[i + 1])
  for (let i = right.length - 2; i >= 0; i -= 2) path.lineTo(right[i], right[i + 1])
  path.closePath()
}

// ---- Lines attached to shapes ----
const centerOf = (el) => [el.x + el.w / 2, el.y + el.h / 2]
/** Where the ray from the middle of a shape toward (tx, ty) leaves it, `gap` outside its edge */
function edgePoint(el, tx, ty, gap = 5) {
  const [cx, cy] = centerOf(el), dx = tx - cx, dy = ty - cy, l = Math.hypot(dx, dy)
  if (l < 1e-6) return [cx, cy]
  const ux = Math.abs(dx) / (el.w / 2), uy = Math.abs(dy) / (el.h / 2)
  const k = 1 / (el.k === 'e' ? Math.hypot(ux, uy) : el.k === 'd' ? ux + uy : Math.max(ux, uy))
  if (k >= 1) return [cx, cy] // the other end is inside the shape
  const t = Math.min(1, k + gap / l)
  return [cx + dx * t, cy + dy * t]
}
/** The real ends of a line: [x1, y1, x2, y2]. An attached end follows its shape. byId: Map of elements */
function lineEnds(el, byId) {
  const A = el.a && byId.get(el.a), B = el.b && byId.get(el.b), sa = A && isBox(A) ? A : null, sb = B && isBox(B) ? B : null
  const from = sa ? centerOf(sa) : [el.x, el.y], to = sb ? centerOf(sb) : [el.x2, el.y2]
  const p = sa ? edgePoint(sa, to[0], to[1]) : from, q = sb ? edgePoint(sb, from[0], from[1]) : to
  return [p[0], p[1], q[0], q[1]]
}
/** Lines whose shape is gone keep the ends they had */
function freeLines(els, before) {
  const now = new Map(els.map((e) => [e.id, e]))
  return els.map((el) => {
    if (!isLine(el) || ((!el.a || now.has(el.a)) && (!el.b || now.has(el.b)))) return el
    const [x, y, x2, y2] = lineEnds(el, before)
    return { ...el, x, y, x2, y2, a: now.has(el.a) ? el.a : '', b: now.has(el.b) ? el.b : '' }
  })
}

// ---- Bounds, hits, transforms. textBox(el) → { w, h } is measured by the drawing part ----
/** [left, top, right, bottom] */
function boundsOf(el, byId, textBox) {
  if (isInk(el)) {
    const p = el.pts, r = el.w * 0.75
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity
    for (let i = 0; i < p.length; i += 3) { a = Math.min(a, p[i]); b = Math.min(b, p[i + 1]); c = Math.max(c, p[i]); d = Math.max(d, p[i + 1]) }
    return [a - r, b - r, c + r, d + r]
  }
  if (isLine(el)) { const [x, y, x2, y2] = lineEnds(el, byId); return [Math.min(x, x2) - 2, Math.min(y, y2) - 2, Math.max(x, x2) + 2, Math.max(y, y2) + 2] }
  if (el.k === 't') { const m = textBox(el); return [el.x, el.y, el.x + m.w, el.y + m.h] }
  return [el.x, el.y, el.x + el.w, el.y + el.h]
}
const unionBounds = (list) => (list.length ? list.reduce((u, b) => [Math.min(u[0], b[0]), Math.min(u[1], b[1]), Math.max(u[2], b[2]), Math.max(u[3], b[3])]) : null)
const inBounds = (b, x, y, pad = 0) => x >= b[0] - pad && y >= b[1] - pad && x <= b[2] + pad && y <= b[3] + pad

function insideBox(el, x, y, grow = 0) {
  const [cx, cy] = centerOf(el), w = el.w / 2 + grow, h = el.h / 2 + grow
  if (w <= 0 || h <= 0) return false
  const ux = Math.abs(x - cx) / w, uy = Math.abs(y - cy) / h
  return el.k === 'e' ? ux * ux + uy * uy <= 1 : el.k === 'd' ? ux + uy <= 1 : ux <= 1 && uy <= 1
}
/** Does (x, y) touch what is drawn? loose: the inside of an empty shape counts too */
function hits(el, x, y, tol, byId, textBox, loose = false) {
  if (isInk(el)) {
    const p = el.pts, d = el.w / 2 + tol
    if (p.length === 3) return Math.hypot(x - p[0], y - p[1]) <= d
    for (let i = 0; i + 3 < p.length; i += 3) if (segDist(x, y, p[i], p[i + 1], p[i + 3], p[i + 4]) <= d) return true
    return false
  }
  if (isLine(el)) return segDist(x, y, ...lineEnds(el, byId)) <= tol + 2
  if (el.k === 't') return inBounds(boundsOf(el, byId, textBox), x, y, tol / 2)
  if (!insideBox(el, x, y, tol)) return false
  return loose || !!el.f || el.k === 'n' || !insideBox(el, x, y, -tol - 2)
}
function insidePolygon(poly, x, y) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside
  }
  return inside
}
/** The points a lasso looks at */
function probePoints(el, byId, textBox) {
  if (isInk(el)) { const o = []; for (let i = 0; i < el.pts.length; i += 3) o.push([el.pts[i], el.pts[i + 1]]); return o }
  if (isLine(el)) { const [x, y, x2, y2] = lineEnds(el, byId); return [[x, y], [(x + x2) / 2, (y + y2) / 2], [x2, y2]] }
  const [a, b, c, d] = boundsOf(el, byId, textBox), mx = (a + c) / 2, my = (b + d) / 2
  return [[mx, my], [mx, b], [mx, d], [a, my], [c, my]]
}
function lassoHits(el, poly, byId, textBox) {
  const p = probePoints(el, byId, textBox)
  return p.filter(([x, y]) => insidePolygon(poly, x, y)).length * 2 > p.length // more than half of it
}

function moveEl(el, dx, dy) {
  if (isInk(el)) return { ...el, pts: el.pts.map((v, i) => (i % 3 === 0 ? v + dx : i % 3 === 1 ? v + dy : v)) }
  if (isLine(el)) return { ...el, x: el.x + dx, y: el.y + dy, x2: el.x2 + dx, y2: el.y2 + dy }
  return { ...el, x: el.x + dx, y: el.y + dy }
}
/** Scale around (ax, ay). Ink and text scale evenly: the caller passes sx = sy for them */
function scaleEl(el, ax, ay, sx, sy) {
  const X = (x) => ax + (x - ax) * sx, Y = (y) => ay + (y - ay) * sy
  if (isInk(el)) return { ...el, w: clamp(el.w * sx, 0.2, 400), pts: el.pts.map((v, i) => (i % 3 === 0 ? X(v) : i % 3 === 1 ? Y(v) : v)) }
  if (isLine(el)) return { ...el, x: X(el.x), y: Y(el.y), x2: X(el.x2), y2: Y(el.y2) }
  if (el.k === 't') return { ...el, x: X(el.x), y: Y(el.y), fs: clamp(el.fs * sx, 2, 800) }
  return { ...el, x: X(el.x), y: Y(el.y), w: Math.max(4, el.w * sx), h: Math.max(4, el.h * sy) }
}
/** Copies with new ids. Lines stay attached only to shapes copied with them */
function cloneEls(list, byId, dx = 0, dy = 0) {
  const ids = new Map(list.map((el) => [el.id, newId()]))
  return list.map((el) => {
    let c = el
    if (isLine(el)) { const [x, y, x2, y2] = lineEnds(el, byId); c = { ...el, x, y, x2, y2, a: ids.get(el.a) || '', b: ids.get(el.b) || '' } }
    return { ...moveEl(c, dx, dy), id: ids.get(el.id) }
  })
}
