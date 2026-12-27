// ---- Screen: two canvases (the drawing, and what changes while dragging) and the toolbars -----------------
const ICONS = {
  select: '<path d="M5 3l14 7-6 2-2 6z"/>', lasso: '<path d="M7 17c-3-1-4-3-4-6 0-4 4-7 9-7s9 3 9 6-4 6-9 6c-3 0-5 0-5 2s2 2 2 3"/>', hand: '<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', highlighter: '<path d="M9 14l-3 3v3h4l2-2M9 14l8-10 4 4-9 9z"/>', eraser: '<path d="M8 20l-5-5L14 4l7 7-9 9zM9 9l7 7M12 20h9"/>',
  rect: '<rect x="4" y="5" width="16" height="14" rx="2"/>', ellipse: '<ellipse cx="12" cy="12" rx="9" ry="7"/>', diamond: '<path d="M12 3l9 9-9 9-9-9z"/>', arrow: '<path d="M5 19L19 5M10 5h9v9"/>', line: '<path d="M5 19L19 5"/>',
  text: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>', note: '<path d="M4 4h16v10l-6 6H4zM20 14h-6v6"/>', fill: '<rect x="4" y="5" width="16" height="14" rx="2" fill="currentColor" fill-opacity=".35"/>', dash: '<path d="M3 12h4M10 12h4M17 12h4"/>',
  bg: '<path d="M4 9h16M4 15h16M9 4v16M15 4v16"/>', finger: '<path d="M9 13V5a2 2 0 014 0v6l5 1c2 .5 2 2 2 3l-1 6h-9l-5-6c1-2 3-2 4-1z"/>', undo: '<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3"/>', redo: '<path d="M16 5l4 4-4 4M20 9H10a5 5 0 000 10h3"/>',
  zoomIn: '<path d="M12 5v14M5 12h14"/>', zoomOut: '<path d="M5 12h14"/>', fit: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', del: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', dup: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V4h12"/>',
  front: '<path d="M12 20V9M7 13l5-5 5 5M5 4h14"/>', back: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', image: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 17l5-5 4 4 3-3 6 5"/><circle cx="15" cy="9" r="1.5"/>',
}
const TOOLS = [['select', 'V'], ['lasso', 'S'], ['hand', 'H'], null, ['pen', 'P'], ['highlighter', 'M'], ['eraser', 'E'], null, ['rect', 'R'], ['ellipse', 'O'], ['diamond', 'D'], ['arrow', 'A'], ['line', 'L'], ['text', 'T'], ['note', 'N']]
const CSS = `
  .cv{position:relative;height:420px;overflow:hidden;border:1px solid var(--line);border-radius:8px;background:var(--bg);user-select:none;-webkit-user-select:none;box-sizing:border-box;outline:none}
  #root[style*="100vh"]{overflow:hidden!important} #root[style*="100vh"] .cv{height:100%}
  .cv.page{position:fixed;inset:0;height:auto}
  .cv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
  .cv.idle canvas{touch-action:pan-x pan-y}
  .cv .live{pointer-events:none}
  .cv-bar{position:absolute;display:flex;align-items:center;gap:2px;padding:4px;background:var(--bg);border:1px solid var(--line);border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.1)}
  .cv-top{top:8px;left:8px;right:8px;display:flex;flex-direction:column;align-items:center;gap:6px;position:absolute;pointer-events:none}
  .cv-top .cv-bar{position:static;pointer-events:auto;max-width:100%;box-sizing:border-box;overflow-x:auto;scrollbar-width:none}
  .cv-zoom{left:8px;bottom:8px}.cv-hist{right:8px;bottom:8px}
  .cv-bar button{flex:none;display:grid;place-items:center;min-width:30px;height:30px;padding:0;border:0;border-radius:6px;background:none;color:var(--fg);font:12px/1 var(--font);cursor:pointer}
  .cv-bar button:hover{background:var(--hover)}.cv-bar button:disabled{opacity:.35;cursor:default}
  .cv-bar button.on{background:var(--sel);color:var(--accent)}
  .cv-bar button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
  .cv-bar svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  .cv-bar i{flex:none;width:1px;height:20px;margin:0 3px;background:var(--line)}
  .cv-bar .sw::before{content:'';width:16px;height:16px;border-radius:50%;background:var(--c)}
  .cv-bar .sw.on{box-shadow:inset 0 0 0 2px var(--accent)}
  .cv-bar .sz::before{content:'';width:var(--d);height:var(--d);border-radius:50%;background:currentColor}
  .cv-used{padding:0 6px;color:var(--warn);font-size:12px;white-space:nowrap}
  .cv-hint{position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);pointer-events:none;text-align:center;padding:110px 20px 50px}
  .cv [hidden]{display:none!important}
  .cv textarea{position:absolute;margin:0;padding:0;border:0;outline:1px dashed var(--accent);outline-offset:3px;border-radius:2px;background:transparent;resize:none;overflow:hidden;line-height:${LINE_H};white-space:pre-wrap;overflow-wrap:break-word;user-select:text;-webkit-user-select:text}
`
document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }))

let ui = null, tool = 'pen', fingerDraws = true, penSeen = false, active = false
const size = { w: 0, h: 0 }
const style = { pen: { c: 0, s: 1 }, highlighter: { c: 4, s: 1 }, shape: { c: 0, s: 1, f: 0, d: 0 }, text: { c: 0, s: 1 }, note: { c: 4 } } // what the next element looks like
const styleKey = (tl = tool) => (tl === 'pen' || tl === 'highlighter' || tl === 'text' || tl === 'note' ? tl : ['rect', 'ellipse', 'diamond', 'arrow', 'line'].includes(tl) ? 'shape' : '')

const make = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e }
function button(icon, label, run, cls = '') {
  const b = make('button', cls); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label)
  if (ICONS[icon]) b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg>`
  b.onclick = () => { run(); b.blur() } // keep the keyboard on the canvas
  return b
}
function setTool(name) {
  closeEditor(true)
  tool = name
  if (name !== 'select' && name !== 'lasso') sel = new Set()
  refresh()
}

function build(root) {
  root.textContent = ''
  const base = make('canvas', 'base'), live = make('canvas', 'live'), wrap = make('div', 'cv', base, live)
  wrap.dir = 'ltr'; wrap.tabIndex = -1
  const tools = make('div', 'cv-bar cv-tools'), props = make('div', 'cv-bar cv-props'), zoom = make('div', 'cv-bar cv-zoom'), hist = make('div', 'cv-bar cv-hist')
  const pct = button('', t('zoomReset'), () => zoomAt(size.w / 2, size.h / 2, 1), 'pct'), used = make('span', 'cv-used'), hint = make('div', 'cv-hint')
  const toolBtns = {}
  for (const x of TOOLS) {
    if (!x) { tools.append(make('i')); continue }
    toolBtns[x[0]] = button(x[0], `${t(x[0])} (${x[1]})`, () => setTool(x[0]))
    toolBtns[x[0]].dataset.tool = x[0]
    tools.append(toolBtns[x[0]])
  }
  const finger = button('finger', t('finger'), () => { fingerDraws = !fingerDraws; refresh() })
  const bgBtn = button('bg', '', () => change(els, BACKGROUNDS[(BACKGROUNDS.indexOf(bg) + 1) % BACKGROUNDS.length]))
  tools.append(make('i'), finger, bgBtn)
  zoom.append(button('zoomOut', t('zoomOut'), () => zoomAt(size.w / 2, size.h / 2, view.z / 1.25)), pct, button('zoomIn', t('zoomIn'), () => zoomAt(size.w / 2, size.h / 2, view.z * 1.25)),
    button('fit', t('fit') + ' (Shift+1)', () => fitView()), button('image', t('image'), copyImage))
  const undoB = button('undo', t('undo') + ' (Ctrl+Z)', undo), redoB = button('redo', t('redo') + ' (Ctrl+Shift+Z)', redo)
  hist.append(used, undoB, redoB)
  wrap.append(hint, make('div', 'cv-top', tools, props), zoom, hist)
  root.append(wrap)
  ui = { root, wrap, base, live, tools, props, hist, pct, used, hint, toolBtns, finger, bgBtn, undoB, redoB, propsKey: '' }
  bindInput()
  new ResizeObserver(measureSize).observe(wrap)
}
function measureSize() {
  const w = ui.wrap.clientWidth, h = ui.wrap.clientHeight, dpr = devicePixelRatio || 1
  if (!w || !h) return
  const first = !size.w
  if (w === size.w && h === size.h && ui.base.width === Math.round(w * dpr)) return
  size.w = w; size.h = h
  for (const c of [ui.base, ui.live]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr) }
  if (first) fitView(true)
  paint() // at once: resizing cleared the canvases
}

/** Colors, sizes and actions for the selection, or for what the tool will draw */
function refreshProps() {
  const list = selected(), key = styleKey(), has = (f) => list.some(f)
  const show = canEdit() && (list.length > 0 || !!key)
  ui.props.hidden = !show
  if (!show) { ui.propsKey = ''; return }
  const cur = list.length ? list[0] : style[key]
  const curSize = !list.length ? cur.s : isInk(cur) ? (cur.k === 's' ? PEN_W : HIGH_W).indexOf(cur.w) : cur.k === 't' ? TEXT_FS.indexOf(cur.fs) : cur.k === 'n' ? -1 : cur.s
  const can = { size: list.length ? has((e) => e.k !== 'n') : key !== 'note', fill: list.length ? has((e) => isBox(e) && e.k !== 'n') : ['rect', 'ellipse', 'diamond'].includes(tool), dash: list.length ? has((e) => !isInk(e) && e.k !== 't' && e.k !== 'n') : key === 'shape' }
  const sig = JSON.stringify([cur.c, curSize, cur.f, cur.d, can, list.length > 0, isDark()])
  if (sig === ui.propsKey) return
  ui.propsKey = sig
  const set = (patch, one) => { if (list.length) editSelected(one); else { Object.assign(style[key], patch); refresh() } }
  const out = []
  COLORS.forEach((_, c) => {
    const b = button('', t('color', { n: c + 1 }), () => set({ c }, (e) => ({ ...e, c })), 'sw' + (cur.c === c ? ' on' : ''))
    b.style.setProperty('--c', (list.length ? cur.k === 'n' : key === 'note') ? noteColor(c) : inkColor(c)); out.push(b)
  })
  if (can.size) {
    out.push(make('i'))
    for (let s = 0; s < 4; s++) {
      const b = button('', t('size', { n: s + 1 }), () => set({ s }, (e) => (e.k === 's' ? { ...e, w: PEN_W[s] } : e.k === 'h' ? { ...e, w: HIGH_W[s] } : e.k === 't' ? { ...e, fs: TEXT_FS[s] } : e.k === 'n' ? e : { ...e, s })), 'sz' + (curSize === s ? ' on' : ''))
      b.style.setProperty('--d', [4, 7, 11, 16][s] + 'px'); out.push(b)
    }
  }
  if (can.fill || can.dash) out.push(make('i'))
  if (can.fill) out.push(button('fill', t('fill'), () => set({ f: cur.f ? 0 : 1 }, (e) => (isBox(e) && e.k !== 'n' ? { ...e, f: cur.f ? 0 : 1 } : e)), cur.f ? 'on' : ''))
  if (can.dash) out.push(button('dash', t('dash'), () => set({ d: cur.d ? 0 : 1 }, (e) => (isInk(e) || e.k === 't' || e.k === 'n' ? e : { ...e, d: cur.d ? 0 : 1 })), cur.d ? 'on' : ''))
  if (list.length) out.push(make('i'), button('front', t('front') + ' (])', () => reorder(true)), button('back', t('back') + ' ([)', () => reorder(false)), button('dup', t('dup') + ' (Ctrl+D)', duplicate), button('del', t('del') + ' (Delete)', () => removeEls(new Set(sel))))
  ui.props.replaceChildren(...out)
}
let frame = 0
/** Something changed: update the toolbars now and paint on the next frame */
function refresh() {
  if (!ui) return
  const edit = canEdit()
  ui.tools.hidden = ui.hist.hidden = !edit
  for (const [k, b] of Object.entries(ui.toolBtns)) { b.classList.toggle('on', k === tool); b.setAttribute('aria-pressed', k === tool) }
  ui.finger.hidden = !penSeen; ui.finger.classList.toggle('on', fingerDraws)
  ui.bgBtn.title = t('bg', { name: t(bg) }); ui.bgBtn.setAttribute('aria-label', ui.bgBtn.title)
  ui.undoB.disabled = !undoStack.length; ui.redoB.disabled = !redoStack.length
  ui.pct.textContent = Math.round(view.z * 100) + '%'
  const used = Math.floor(sceneSize(els) / LIMIT * 100)
  ui.used.hidden = used < 70; ui.used.textContent = t('used', { n: used.toLocaleString(offidia.locale) })
  ui.hint.hidden = els.length > 0 || !!gesture || !!editing
  ui.hint.textContent = edit ? t('empty') : t('emptyView')
  ui.wrap.classList.toggle('page', !!ctx.page); ui.wrap.classList.toggle('idle', !ctx.page && !active)
  document.body.style.minHeight = ctx.page ? '420px' : ''
  refreshProps(); refreshCursor()
  if (editing) placeEditor()
  if (!frame) frame = requestAnimationFrame(paint)
}
function refreshCursor(over = '') {
  const pan = gesture?.pan
  ui.base.style.cursor = pan ? 'grabbing' : !canEdit() || tool === 'hand' || spaceDown ? 'grab' : tool === 'select' ? over || 'default' : tool === 'text' ? 'text' : 'crosshair'
}

// ---- Painting ----
function paint() {
  cancelAnimationFrame(frame); frame = 0
  if (!ui || !size.w) return
  const g = ui.base.getContext('2d'), dpr = devicePixelRatio || 1
  g.setTransform(dpr, 0, 0, dpr, 0, 0)
  g.clearRect(0, 0, size.w, size.h)
  drawBackground(g, bg, view, size.w, size.h)
  g.setTransform(dpr * view.z, 0, 0, dpr * view.z, -view.x * view.z * dpr, -view.y * view.z * dpr)
  const map = byId(), x2 = view.x + size.w / view.z, y2 = view.y + size.h / view.z
  for (const el of els) {
    const b = cachedBounds(el)
    if (b[2] < view.x - 12 || b[3] < view.y - 12 || b[0] > x2 + 12 || b[1] > y2 + 12) continue
    drawEl(g, el, map, view.z, editing?.id === el.id)
  }
  paintLive()
}
const inkBounds = new WeakMap()
function cachedBounds(el) {
  if (!isInk(el)) return bounds(el)
  let b = inkBounds.get(el)
  if (!b) inkBounds.set(el, (b = bounds(el)))
  return b
}
const HANDLE = 9
/** Handles on screen: [name, x, y] */
function handles() {
  const list = selected()
  if (!canEdit() || !list.length || (gesture && !gesture.showHandles)) return []
  if (list.length === 1 && isLine(list[0])) { const [x, y, x2, y2] = lineEnds(list[0], byId()); return [['start', ...toScreen(x, y)], ['end', ...toScreen(x2, y2)]] }
  const b = selBounds(), [l, tp] = toScreen(b[0], b[1]), [r, bt] = toScreen(b[2], b[3]), p = 6
  return [['nw', l - p, tp - p], ['ne', r + p, tp - p], ['se', r + p, bt + p], ['sw', l - p, bt + p]]
}
/** The layer above the drawing: the stroke being written, the selection, the marquee */
function paintLive() {
  const g = ui.live.getContext('2d'), dpr = devicePixelRatio || 1
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, ui.live.width, ui.live.height)
  if (gesture?.draw) {
    g.setTransform(dpr * view.z, 0, 0, dpr * view.z, -view.x * view.z * dpr, -view.y * view.z * dpr)
    gesture.draw(g)
  }
  g.setTransform(dpr, 0, 0, dpr, 0, 0)
  if (!sel.size || !canEdit() || editing) return
  g.strokeStyle = cssVar('--accent', '#2383e2'); g.lineWidth = 1.5
  const list = selected()
  if (list.length > 1 && list.length <= 300) { g.globalAlpha = 0.45; for (const el of list) { const b = cachedBounds(el), [x, y] = toScreen(b[0], b[1]); g.strokeRect(x, y, (b[2] - b[0]) * view.z, (b[3] - b[1]) * view.z) } g.globalAlpha = 1 }
  const b = selBounds()
  if (b && !(list.length === 1 && isLine(list[0]))) { const [x, y] = toScreen(b[0], b[1]); g.strokeRect(x - 6, y - 6, (b[2] - b[0]) * view.z + 12, (b[3] - b[1]) * view.z + 12) }
  g.fillStyle = cssVar('--bg', '#fff')
  for (const [, x, y] of handles()) { g.beginPath(); g.arc(x, y, HANDLE / 2, 0, Math.PI * 2); g.fill(); g.stroke() }
}
