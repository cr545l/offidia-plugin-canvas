// ---- Drawing ------------------------------------------------------------------------------------------
// Documents store color numbers, so a drawing made in light mode stays readable in dark mode. [light ink, dark ink, light note, dark note]
const COLORS = [
  ['#37352f', '#e3e2e0', '#f1f1ef', '#3a3a38'], ['#787774', '#9b9a97', '#e3e2e0', '#474745'], ['#d44c47', '#ff7369', '#ffe2dd', '#6e3630'], ['#d9730d', '#ffa344', '#fadec9', '#6b4320'],
  ['#cb9100', '#ffdc49', '#fdecc8', '#665218'], ['#2f8f5b', '#4dcb8b', '#dbeddb', '#2b5a41'], ['#2378c8', '#529cff', '#d3e5ef', '#284b72'], ['#9065b0', '#b98ae0', '#e8deee', '#553c6b'],
]
const PEN_W = [2, 3.5, 6, 11], HIGH_W = [12, 18, 28, 44], LINE_W = [1.5, 2.5, 4, 6.5], TEXT_FS = [14, 20, 30, 46]
const LABEL_FS = 16, LINE_H = 1.3, PAD = 10
const isDark = () => offidia.theme.mode === 'dark'
const inkColor = (c) => COLORS[c][isDark() ? 1 : 0]
const noteColor = (c) => COLORS[c][isDark() ? 3 : 2]
const cssVar = (name, fallback) => offidia.theme.vars[name] || fallback
const fontOf = (fs) => fs + 'px ' + cssVar('--font', 'sans-serif')

const measure = document.createElement('canvas').getContext('2d')
let textCache = new WeakMap(), pathCache = new WeakMap()

/** Lines of a label. Breaks at spaces, between CJK characters, and inside words longer than the line */
function wrapText(text, fs, maxW) {
  measure.font = fontOf(fs)
  const out = [], width = (s) => measure.measureText(s).width
  for (const para of text.split('\n')) {
    let line = ''
    for (const tok of para.match(/[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]|\s+|[^\s\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]+/g) || []) {
      if (width((line + tok).trimEnd()) <= maxW) { line += tok; continue }
      if (line.trim()) { out.push(line.trimEnd()); line = '' }
      if (/^\s/.test(tok)) continue
      if (width(tok) <= maxW) { line = tok; continue }
      for (const ch of tok) { if (line && width(line + ch) > maxW) { out.push(line); line = '' } line += ch }
    }
    out.push(line.trimEnd())
  }
  return out
}
/** Width a label may take inside a shape */
const labelWidth = (el) => Math.max(20, el.w * (el.k === 'e' ? 0.72 : el.k === 'd' ? 0.55 : 1) - PAD * 2 * (el.k === 'r' || el.k === 'n' ? 1 : 0))
/** { lines, w, h } of a text or a label */
function textBox(el) {
  let m = textCache.get(el)
  if (m) return m
  const fs = el.k === 't' ? el.fs : LABEL_FS
  const lines = isBox(el) ? wrapText(el.t, fs, labelWidth(el)) : el.t.split('\n')
  measure.font = fontOf(fs)
  m = { lines, w: Math.max(fs / 2, ...lines.map((l) => measure.measureText(l).width)), h: lines.length * fs * LINE_H }
  textCache.set(el, m)
  return m
}
/** A shape grows when its label needs more room */
function growForLabel(el) {
  if (!isBox(el) || !el.t) return el
  const need = textBox(el).h / (el.k === 'e' ? 0.7 : el.k === 'd' ? 0.5 : 1) + PAD * 2
  return need > el.h ? { ...el, h: need } : el
}

/** Path of an ink stroke, kept per element: a coarse one, and a fine one for zooming in */
function inkPath(el, zoom) {
  let c = pathCache.get(el)
  if (!c) pathCache.set(el, (c = {}))
  const key = zoom > 1.6 ? 'fine' : 'coarse'
  if (!c[key]) { c[key] = new Path2D(); traceInk(c[key], el, key === 'fine' ? 0.8 : 2.5) }
  return c[key]
}
function shapePath(g, el) {
  const { x, y, w, h } = el
  g.beginPath()
  if (el.k === 'e') g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2)
  else if (el.k === 'd') { g.moveTo(x + w / 2, y); g.lineTo(x + w, y + h / 2); g.lineTo(x + w / 2, y + h); g.lineTo(x, y + h / 2); g.closePath() }
  else {
    const r = Math.min(el.k === 'n' ? 4 : 8, w / 2, h / 2)
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath()
  }
}
function drawLines(g, m, fs, x, y, align) {
  g.font = fontOf(fs); g.textAlign = align; g.textBaseline = 'middle'
  m.lines.forEach((l, i) => g.fillText(l, x, y + (i + 0.5) * fs * LINE_H))
}
function drawEl(g, el, byId, zoom, hideText) {
  const color = inkColor(el.c)
  if (isInk(el)) {
    g.fillStyle = color
    if (el.k === 'h') g.globalAlpha = 0.35
    g.fill(inkPath(el, zoom))
    g.globalAlpha = 1
    return
  }
  if (el.k === 't') { if (!hideText) { g.fillStyle = color; drawLines(g, textBox(el), el.fs, el.x, el.y, 'left') } return }
  const lw = LINE_W[el.s]
  g.strokeStyle = color; g.lineWidth = lw; g.lineJoin = g.lineCap = 'round'
  g.setLineDash(el.d ? [lw * 2.5, lw * 2.5] : [])
  if (isLine(el)) {
    const [x, y, x2, y2] = lineEnds(el, byId), a = Math.atan2(y2 - y, x2 - x), len = Math.hypot(x2 - x, y2 - y)
    g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke()
    g.setLineDash([])
    if (el.k === 'a') {
      const s = Math.min(7 + lw * 2.5, len * 0.6)
      g.beginPath()
      g.moveTo(x2 - s * Math.cos(a - 0.5), y2 - s * Math.sin(a - 0.5)); g.lineTo(x2, y2); g.lineTo(x2 - s * Math.cos(a + 0.5), y2 - s * Math.sin(a + 0.5))
      g.stroke()
    }
    if (el.t && !hideText) {
      const m = textBox(el), cx = (x + x2) / 2, cy = (y + y2) / 2
      g.fillStyle = cssVar('--bg', '#fff'); g.fillRect(cx - m.w / 2 - 4, cy - m.h / 2, m.w + 8, m.h)
      g.fillStyle = color; drawLines(g, m, LABEL_FS, cx, cy - m.h / 2, 'center')
    }
    return
  }
  shapePath(g, el)
  if (el.k === 'n') { g.fillStyle = noteColor(el.c); g.fill() }
  else {
    if (el.f) { g.fillStyle = noteColor(el.c); g.fill() }
    g.stroke()
  }
  g.setLineDash([])
  if (el.t && !hideText) {
    const m = textBox(el), [cx, cy] = centerOf(el)
    g.fillStyle = el.k === 'n' ? inkColor(0) : color
    drawLines(g, m, LABEL_FS, cx, cy - m.h / 2, 'center')
  }
}
function drawBackground(g, bg, view, w, h) {
  if (bg === 'plain') return
  let gap = (bg === 'lines' ? 32 : 24) * view.z
  while (gap < 14) gap *= 2
  const ox = -((view.x * view.z) % gap), oy = -((view.y * view.z) % gap)
  g.fillStyle = cssVar('--fg', '#888'); g.globalAlpha = bg === 'dots' ? 0.18 : 0.09
  if (bg === 'dots') { for (let y = oy - gap; y < h + gap; y += gap) for (let x = ox - gap; x < w + gap; x += gap) g.fillRect(Math.round(x), Math.round(y), 1.5, 1.5) } else {
    for (let y = oy - gap; y < h + gap; y += gap) g.fillRect(0, Math.round(y), w, 1)
    if (bg === 'grid') for (let x = ox - gap; x < w + gap; x += gap) g.fillRect(Math.round(x), 0, 1, h)
  }
  g.globalAlpha = 1
}
