// ---- Pointer --------------------------------------------------------------------------------------------
let spaceDown = false, penDown = false, lastPos = [0, 0]
const touches = new Map() // pointerId → [x, y]

const posOf = (e) => { const r = ui.base.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
/** Topmost element at a point: what is drawn first, then the inside of empty shapes */
function pick(x, y) {
  const tol = 6 / view.z, map = byId()
  for (const loose of [false, true]) for (let i = els.length - 1; i >= 0; i--) {
    const el = els[i]
    if (inBounds(cachedBounds(el), x, y, tol + 4) && hits(el, x, y, tol, map, textBox, loose)) return el
  }
  return null
}
/** The shape a line would attach to */
function pickShape(x, y) { for (let i = els.length - 1; i >= 0; i--) if (isBox(els[i]) && insideBox(els[i], x, y, 6 / view.z)) return els[i]; return null }
const pickHandle = (sx, sy, touch) => handles().find(([, x, y]) => Math.hypot(x - sx, y - sy) <= (touch ? 20 : HANDLE))

function panGesture(sx, sy) {
  let [px, py] = [sx, sy]
  return { pan: true, keepOnSync: true, move(e) { const [x, y] = posOf(e); view.x -= (x - px) / view.z; view.y -= (y - py) / view.z; px = x; py = y; refresh() }, end() {}, cancel() {} }
}
function pinchGesture() {
  const read = () => { const [a, b] = [...touches.values()]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.max(10, Math.hypot(a[0] - b[0], a[1] - b[1])) } }
  let last = read()
  return { pan: true, pinch: true, keepOnSync: true, move() {
    if (touches.size < 2) return
    const p = read(), [x, y] = toWorld(last.x, last.y)
    view.z = clamp(view.z * p.d / last.d, MIN_Z, MAX_Z); view.x = x - p.x / view.z; view.y = y - p.y / view.z
    last = p; refresh()
  }, end() {}, cancel() {} }
}

/** Writing. The hand's jitter is smoothed by time, not by event count, so 60 Hz mice and 240 Hz pens feel the same.
 *  Without a pressure sensor, the speed stands in: fast is thin. */
function inkGesture(e, high) {
  const st = style[high ? 'highlighter' : 'pen'], real = e.pointerType === 'pen'
  const el = { k: high ? 'h' : 's', id: newId(), c: st.c, w: (high ? HIGH_W : PEN_W)[st.s], pts: [] }
  const press = (ev) => clamp(Math.pow(ev.pressure || 0.5, 0.8), 0.05, 1)
  let [x, y] = toWorld(...posOf(e)), p = real ? press(e) : 0.5, time = e.timeStamp, raw = [x, y]
  el.pts.push(x, y, high ? 0.5 : p)
  const add = (ev) => {
    const [rx, ry] = toWorld(...posOf(ev)), dt = clamp(ev.timeStamp - time, 1, 50), far = Math.hypot(rx - raw[0], ry - raw[1])
    if (!far) return
    const speed = far * view.z / dt, k = 1 - Math.exp(-dt / 10)
    p += ((real ? press(ev) : clamp(0.72 - speed * 0.16, 0.25, 0.72)) - p) * (1 - Math.exp(-dt / (real ? 12 : 45)))
    x += (rx - x) * k; y += (ry - y) * k; time = ev.timeStamp; raw = [rx, ry]
    el.pts.push(x, y, high ? 0.5 : p)
  }
  return {
    keepOnSync: true,
    move(_, events) { events.forEach(add); schedulePaintLive() },
    draw(g) {
      // the line reaches the pen tip even though the smoothed point lags a little behind it
      drawEl(g, { ...el, pts: [...el.pts, raw[0], raw[1], high ? 0.5 : p] }, byId(), view.z)
    },
    end() {
      const pts = simplify([...el.pts, raw[0], raw[1], high ? 0.5 : p], 0.25 / clamp(view.z, 0.5, 2.5), el.w)
      const n = pts.length
      if (n === 6 && pts[0] === pts[3] && pts[1] === pts[4]) pts.length = 3 // a dot
      change([...els, { ...el, pts }])
    },
    cancel() {},
  }
}
function eraseGesture(e) {
  const before = now(), gone = new Set(), map = byId()
  let [x, y] = toWorld(...posOf(e))
  const at = (ax, ay) => { for (const el of before.els) if (!gone.has(el.id) && inBounds(cachedBounds(el), ax, ay, 10 / view.z) && hits(el, ax, ay, 6 / view.z, map, textBox)) gone.add(el.id) }
  const show = () => { els = freeLines(before.els.filter((el) => !gone.has(el.id)), map); refresh() }
  at(x, y); if (gone.size) show()
  return {
    move(_, events) {
      const n = gone.size
      for (const ev of events) {
        const [nx, ny] = toWorld(...posOf(ev)), steps = Math.min(200, Math.ceil(Math.hypot(nx - x, ny - y) * view.z / 5))
        for (let i = 1; i <= steps; i++) at(x + (nx - x) * i / steps, y + (ny - y) * i / steps)
        x = nx; y = ny
      }
      if (gone.size !== n) show()
    },
    end() { commit(before) }, cancel() { els = before.els; refresh() },
  }
}
const snapAngle = (x, y, x2, y2) => { const a = Math.round(Math.atan2(y2 - y, x2 - x) / (Math.PI / 12)) * (Math.PI / 12), l = Math.hypot(x2 - x, y2 - y); return [x + l * Math.cos(a), y + l * Math.sin(a)] }
function shapeGesture(e, k) {
  const before = now(), st = style[k === 'n' ? 'note' : 'shape'], [x, y] = toWorld(...posOf(e)), id = newId()
  let el = null
  return {
    move(ev) {
      const [mx, my] = toWorld(...posOf(ev))
      let w = mx - x, h = my - y
      if (Math.hypot(w, h) * view.z < 5 && !el) return
      if (ev.shiftKey) { const m = Math.max(Math.abs(w), Math.abs(h)); w = Math.sign(w || 1) * m; h = Math.sign(h || 1) * m }
      el = { k, id, x: Math.min(x, x + w), y: Math.min(y, y + h), w: Math.max(4, Math.abs(w)), h: Math.max(4, Math.abs(h)), s: 0, f: 0, d: 0, t: '', ...st }
      els = [...before.els, el]; refresh()
    },
    end() {
      if (!el) { const [w, h] = k === 'n' ? [160, 140] : k === 'd' ? [160, 110] : [150, 80]; el = { k, id, x: x - w / 2, y: y - h / 2, w, h, s: 0, f: 0, d: 0, t: '', ...st }; els = [...before.els, el] }
      if (!commit(before)) return
      tool = 'select'; sel = new Set([id]); refresh()
      if (k === 'n') openEditor(byId().get(id))
    },
    cancel() { els = before.els; refresh() },
  }
}
/** Draws a new line, or moves one end of an existing one. An end dropped on a shape stays attached to it */
function lineGesture(e, k, old = null, which = 'end') {
  const before = now(), start = toWorld(...posOf(e)), id = old ? old.id : newId()
  const fixed = old && lineEnds(old, byId())
  const from = old ? null : pickShape(...start)
  let el = old
  return {
    move(ev) {
      let [x, y] = toWorld(...posOf(ev))
      const hit = pickShape(x, y)
      if (old) {
        const other = which === 'end' ? [fixed[0], fixed[1]] : [fixed[2], fixed[3]], otherId = which === 'end' ? old.a : old.b
        if (ev.shiftKey) [x, y] = snapAngle(...other, x, y)
        const to = hit && hit.id !== otherId ? hit.id : ''
        el = which === 'end' ? { ...old, x: fixed[0], y: fixed[1], x2: x, y2: y, b: to } : { ...old, x, y, x2: fixed[2], y2: fixed[3], a: to }
        els = before.els.map((o) => (o === old ? el : o))
      } else {
        if (!el && Math.hypot(x - start[0], y - start[1]) * view.z < 5) return
        if (ev.shiftKey) [x, y] = snapAngle(...start, x, y)
        el = { k, id, x: start[0], y: start[1], x2: x, y2: y, a: from ? from.id : '', b: hit && hit !== from ? hit.id : '', t: '', ...style.shape, f: 0 }
        els = [...before.els, el]
      }
      refresh()
    },
    draw(g) {
      if (!el) return
      g.strokeStyle = cssVar('--accent', '#2383e2'); g.lineWidth = 3 / view.z; g.setLineDash([])
      for (const sid of [el.a, el.b]) { const s = sid && byId().get(sid); if (s) { shapePath(g, s); g.stroke() } }
    },
    end() { if (commit(before) && !old) { tool = 'select'; sel = new Set([id]) } refresh() },
    cancel() { els = before.els; refresh() },
  }
}
function moveGesture(e, wasSelected, hit) {
  const before = now(), [x, y] = toWorld(...posOf(e)), map = byId()
  let moved = false
  return {
    showHandles: true,
    move(ev) {
      let [mx, my] = toWorld(...posOf(ev))
      if (!moved && Math.hypot(mx - x, my - y) * view.z < 4) return
      moved = true
      let dx = mx - x, dy = my - y
      if (ev.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0 }
      els = shiftSelected(before.els, map, dx, dy); refresh()
    },
    end(ev) {
      if (moved) { commit(before); return }
      if (wasSelected && ev.shiftKey) sel.delete(hit.id); else if (wasSelected && sel.size > 1) sel = new Set([hit.id])
      refresh()
    },
    cancel() { els = before.els; refresh() },
  }
}
/** Moves the selection. An attached end lets go when only the line moves */
function shiftSelected(list, map, dx, dy) {
  return list.map((el) => {
    if (!sel.has(el.id)) return el
    if (!isLine(el)) return moveEl(el, dx, dy)
    const [x, y, x2, y2] = lineEnds(el, map)
    return moveEl({ ...el, x, y, x2, y2, a: sel.has(el.a) ? el.a : '', b: sel.has(el.b) ? el.b : '' }, dx, dy)
  })
}
function resizeGesture(name) {
  const before = now(), b = selBounds(), ax = name.includes('w') ? b[2] : b[0], ay = name.includes('n') ? b[3] : b[1]
  const hx = name.includes('w') ? b[0] : b[2], hy = name.includes('n') ? b[1] : b[3], even = selected().some((e) => isInk(e) || e.k === 't')
  return {
    showHandles: true,
    move(ev) {
      const [mx, my] = toWorld(...posOf(ev)), pad = 6 / view.z
      let sx = Math.max(0.05, (mx - (name.includes('w') ? -pad : pad) - ax) / (hx - ax || 1)), sy = Math.max(0.05, (my - (name.includes('n') ? -pad : pad) - ay) / (hy - ay || 1))
      if (even || ev.shiftKey) sx = sy = Math.max(sx, sy)
      els = before.els.map((el) => (sel.has(el.id) ? scaleEl(el, ax, ay, sx, sy) : el)); refresh()
    },
    end() { els = els.map((el) => (sel.has(el.id) ? growForLabel(el) : el)); commit(before) },
    cancel() { els = before.els; refresh() },
  }
}
/** Selecting by a rectangle or by a free line around things */
function areaGesture(e, free) {
  const start = toWorld(...posOf(e)), base = e.shiftKey ? new Set(sel) : new Set()
  let poly = [start]
  sel = base
  return {
    keepOnSync: true,
    move(ev, events) {
      const at = toWorld(...posOf(ev)), map = byId()
      if (free) for (const x of events) poly.push(toWorld(...posOf(x)))
      else poly = [start, [at[0], start[1]], at, [start[0], at[1]]]
      const box = [Math.min(start[0], at[0]), Math.min(start[1], at[1]), Math.max(start[0], at[0]), Math.max(start[1], at[1])]
      const inside = (el) => { if (free) return lassoHits(el, poly, map, textBox); const b = cachedBounds(el); return b[0] >= box[0] && b[1] >= box[1] && b[2] <= box[2] && b[3] <= box[3] }
      sel = new Set([...base, ...els.filter(inside).map((el) => el.id)]); refresh()
    },
    draw(g) {
      if (poly.length < 3) return
      g.beginPath(); poly.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath()
      g.fillStyle = g.strokeStyle = cssVar('--accent', '#2383e2'); g.globalAlpha = 0.08; g.fill(); g.globalAlpha = 1
      g.lineWidth = 1 / view.z; g.setLineDash(free ? [5 / view.z, 4 / view.z] : []); g.stroke()
    },
    end() { if (free && sel.size) tool = 'select'; refresh() },
    cancel() { refresh() },
  }
}
function startGesture(e) {
  const [sx, sy] = posOf(e), touch = e.pointerType === 'touch'
  if (e.button === 1 || spaceDown || tool === 'hand' || !canEdit()) return panGesture(sx, sy)
  if (e.pointerType === 'pen' && (e.buttons & 34 || e.button === 5)) return eraseGesture(e) // the pen's eraser end or its side button
  if (e.button > 0) return null
  if (touch && penSeen && !fingerDraws && tool !== 'select' && tool !== 'lasso') return panGesture(sx, sy) // the pen writes, fingers move
  const [x, y] = toWorld(sx, sy)
  if (tool === 'pen' || tool === 'highlighter') return inkGesture(e, tool === 'highlighter')
  if (tool === 'eraser') return eraseGesture(e)
  if (tool === 'arrow' || tool === 'line') return lineGesture(e, tool === 'arrow' ? 'a' : 'l')
  if (tool === 'text') return { move() {}, cancel() {}, end() { const hit = pick(x, y); tool = 'select'; openEditor(hit && !isInk(hit) ? hit : null, x, y) } }
  const kind = { rect: 'r', ellipse: 'e', diamond: 'd', note: 'n' }[tool]
  if (kind) return shapeGesture(e, kind)
  const h = pickHandle(sx, sy, touch)
  if (h) return h[0] === 'start' || h[0] === 'end' ? lineGesture(e, '', selected()[0], h[0]) : resizeGesture(h[0])
  if (tool === 'lasso') return areaGesture(e, true)
  const b = sel.size > 1 ? selBounds() : null, hit = pick(x, y) || (b && inBounds(b, x, y) ? selected()[0] : null)
  if (!hit) return areaGesture(e, false)
  const was = sel.has(hit.id)
  if (!was) sel = new Set(e.shiftKey ? [...sel, hit.id] : [hit.id])
  return moveGesture(e, was, hit)
}
let liveFrame = 0
function schedulePaintLive() { if (!liveFrame) liveFrame = requestAnimationFrame(() => { liveFrame = 0; paintLive() }) }

let gestureId = null, lastTap = null
function dropGesture() { if (gesture) { const g = gesture; gesture = null; gestureId = null; g.cancel(); refresh() } }
function onDown(e) {
  const pen = e.pointerType === 'pen', touch = e.pointerType === 'touch'
  lastPos = posOf(e)
  if (!active && !ctx.page && touch) { touches.set(e.pointerId, lastPos); return } // in a page of text, a swipe scrolls the page; a tap wakes the drawing (onUp)
  active = true
  if (editing) closeEditor(true)
  if (pen) {
    if (!penSeen) { penSeen = true; fingerDraws = false }
    penDown = true; touches.clear(); dropGesture() // a palm that landed before the pen
  }
  if (touch) {
    if (penDown) return // the palm
    touches.set(e.pointerId, lastPos)
    if (touches.size === 2) { dropGesture(); gesture = pinchGesture(); gestureId = null; refresh(); return }
    if (touches.size > 2) return
  }
  if (gesture) return
  try { ui.base.setPointerCapture(e.pointerId) } catch { /* the pointer is already gone */ }
  gesture = startGesture(e); gestureId = e.pointerId
  refresh()
}
function onMove(e) {
  const at = posOf(e)
  if (touches.has(e.pointerId)) touches.set(e.pointerId, at)
  if (!gesture) {
    if (e.pointerType !== 'touch') lastPos = at
    if (canEdit() && tool === 'select') { const h = pickHandle(...at), over = h ? (h[0] === 'nw' || h[0] === 'se' ? 'nwse-resize' : h[0] === 'ne' || h[0] === 'sw' ? 'nesw-resize' : 'move') : pick(...toWorld(...at)) ? 'move' : ''; refreshCursor(over) }
    return
  }
  if (gesture.pinch ? !touches.has(e.pointerId) : e.pointerId !== gestureId) return
  lastPos = at
  const all = e.getCoalescedEvents?.() || []
  gesture.move(e, all.length ? all : [e])
}
function onUp(e) {
  const wasTouch = touches.delete(e.pointerId)
  if (e.pointerType === 'pen') penDown = false
  if (!active) { if (wasTouch && e.type === 'pointerup') { active = true; refresh() } return }
  if (!gesture) return
  if (gesture.pinch) { if (touches.size < 2) { gesture = null; refresh() } return }
  if (e.pointerId !== gestureId) return
  const g = gesture
  gesture = null; gestureId = null
  if (e.type === 'pointercancel') { g.cancel(); refresh(); return }
  g.end(e); refresh()
  // Double click or double tap: edit the label, or start a text on an empty spot
  const at = posOf(e), tap = { at, time: e.timeStamp }
  const twice = lastTap && e.timeStamp - lastTap.time < 400 && Math.hypot(at[0] - lastTap.at[0], at[1] - lastTap.at[1]) < 12
  lastTap = twice || editing ? null : tap
  if (twice && canEdit() && tool === 'select' && !editing && !e.shiftKey) {
    const [x, y] = toWorld(...at), hit = pick(x, y)
    if (!hit || !isInk(hit)) openEditor(hit, x, y)
  }
}
function bindInput() {
  const c = ui.base
  c.addEventListener('pointerdown', onDown); c.addEventListener('pointermove', onMove); c.addEventListener('pointerup', onUp); c.addEventListener('pointercancel', onUp)
  c.addEventListener('contextmenu', (e) => { if (canEdit()) e.preventDefault() }) // the pen's side button
  c.addEventListener('touchend', (e) => { if (editing && e.cancelable) e.preventDefault() }, { passive: false }) // the simulated click would take the focus from the editor
  ui.wrap.addEventListener('wheel', (e) => {
    const zoom = e.ctrlKey || e.metaKey
    if (!zoom && !ctx.page && !active) return // in a page of text the wheel scrolls the page until the drawing is clicked
    e.preventDefault()
    if (gesture) return
    const unit = e.deltaMode === 1 ? 20 : 1
    if (zoom) { zoomAt(...posOf(e), view.z * Math.exp(-clamp(e.deltaY * unit, -60, 60) * 0.008)); return }
    view.x += (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * unit / view.z; view.y += (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * unit / view.z
    refresh()
  }, { passive: false })
}

// ---- Text editor: a textarea over the element, so input methods (Korean, Japanese, Chinese) work as anywhere else ----
function openEditor(el, x = 0, y = 0) {
  if (!canEdit()) return
  closeEditor(true)
  const isNew = !el
  if (isNew) { const fs = TEXT_FS[style.text.s]; el = { k: 't', id: newId(), x, y: y - fs * LINE_H / 2, c: style.text.c, fs, t: '' } }
  const area = make('textarea'); area.value = el.t || ''; area.spellcheck = false
  editing = { id: el.id, el, isNew, area }
  ui.wrap.append(area)
  area.addEventListener('input', placeEditor)
  area.addEventListener('blur', () => closeEditor(true))
  area.addEventListener('keydown', (e) => {
    e.stopPropagation()
    if (e.key === 'Escape' && !e.isComposing) { e.preventDefault(); closeEditor(true) }
  })
  sel = isNew ? new Set() : new Set([el.id])
  refresh(); area.focus(); area.select()
}
function placeEditor() {
  const { el, area } = editing, fs = el.k === 't' ? el.fs : LABEL_FS, probe = { ...el, t: area.value }, m = textBox(probe), st = area.style
  let x = el.x, y = el.y, w = m.w + fs
  if (isBox(el)) { const [cx, cy] = centerOf(el); w = labelWidth(el) + 1; x = cx - w / 2; y = cy - m.h / 2 } else if (isLine(el)) { const [a, b, c, d] = lineEnds(el, byId()); x = (a + c) / 2 - w / 2; y = (b + d) / 2 - m.h / 2 }
  const [sx, sy] = toScreen(x, y)
  st.left = sx + 'px'; st.top = sy + 'px'; st.width = w * view.z + 'px'; st.height = m.h * view.z + 'px'
  st.font = fontOf(fs * view.z); st.lineHeight = LINE_H; st.textAlign = el.k === 't' ? 'left' : 'center'; st.whiteSpace = isBox(el) ? 'pre-wrap' : 'pre'
  st.color = el.k === 'n' ? inkColor(0) : inkColor(el.c)
}
function closeEditor(keep) {
  if (!editing) return
  const { id, area, isNew, el } = editing, text = area.value.replace(/\s+$/, '')
  editing = null // first: removing the textarea fires blur
  area.remove()
  if (keep && canEdit()) {
    if (isNew) { if (text && change([...els, { ...el, t: text }])) sel = new Set([id]) } else if (el.k === 't' && !text) removeEls(new Set([id]))
    else if (text !== el.t) change(els.map((o) => (o.id === id ? growForLabel({ ...o, t: text }) : o)))
  }
  refresh()
}

// ---- Commands on the selection ----
function reorder(front) { const s = selected(), rest = els.filter((e) => !sel.has(e.id)); change(front ? [...rest, ...s] : [...s, ...rest]) }
function insertCopies(list) { if (change([...els, ...list])) { tool = 'select'; sel = new Set(list.map((e) => e.id)) } refresh() }
const duplicate = () => { if (sel.size) insertCopies(cloneEls(selected(), byId(), 16, 16)) }

// ---- Clipboard: other canvases get the elements, everything else a picture and the words ----
const MIME = 'application/x-offidia-canvas'
function toImage(list) {
  const map = byId(), b = unionBounds(list.map(bounds)), pad = 16, w = b[2] - b[0] + pad * 2, h = b[3] - b[1] + pad * 2
  const k = Math.min(2, 4096 / Math.max(w, h)), c = document.createElement('canvas'), g = c.getContext('2d')
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k))
  g.fillStyle = cssVar('--bg', '#fff'); g.fillRect(0, 0, c.width, c.height)
  g.setTransform(k, 0, 0, k, (pad - b[0]) * k, (pad - b[1]) * k)
  for (const el of list) drawEl(g, el, map, k)
  return { url: c.toDataURL('image/png'), w: Math.round(w) }
}
let imageOnly = false
function onCopy(e, cut) {
  if (editing) return
  const list = sel.size ? selected() : imageOnly ? els : []
  if (!list.length) return
  e.preventDefault()
  const img = toImage(list), d = e.clipboardData
  d.setData('text/html', `<img src="${img.url}" width="${img.w}">`)
  if (!imageOnly) {
    d.setData('text/plain', list.map((x) => x.t).filter(Boolean).join('\n'))
    d.setData(MIME, JSON.stringify(packScene(bg, cloneEls(list, byId()))))
    if (cut && canEdit()) removeEls(new Set(sel))
  }
}
/** The frame has no clipboard permission, so this goes through a copy event */
function copyImage() {
  if (!els.length) return
  closeEditor(true)
  imageOnly = true
  let done = false
  try { done = document.execCommand('copy') } finally { imageOnly = false }
  toast(done ? t('copied') : t('copyFail'))
}
function onPaste(e) {
  if (editing || !canEdit() || gesture) return
  const raw = e.clipboardData.getData(MIME), at = toWorld(...lastPos)
  if (raw) {
    let list = []
    try { list = unpackScene(JSON.parse(raw)).els } catch { /* not ours */ }
    if (!list.length) return
    e.preventDefault()
    const map = new Map(list.map((x) => [x.id, x])), b = unionBounds(list.map((x) => boundsOf(x, map, textBox)))
    insertCopies(cloneEls(list, map, at[0] - (b[0] + b[2]) / 2, at[1] - (b[1] + b[3]) / 2))
    return
  }
  const text = e.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n').trimEnd().slice(0, 20000)
  if (!text) return
  e.preventDefault()
  insertCopies([{ k: 't', id: newId(), x: at[0], y: at[1], c: style.text.c, fs: TEXT_FS[style.text.s], t: text }])
}

// ---- Keyboard. Letters are read from the key position when the input language is not Latin (ㅂ is still Q's key) ----
function onKey(e) {
  if (!ctx || editing || e.isComposing) return
  const letter = /^[a-z]$/i.test(e.key) ? e.key.toUpperCase() : /^Key[A-Z]$/.test(e.code) ? e.code[3] : '', mod = e.ctrlKey || e.metaKey, edit = canEdit()
  const done = (f) => { e.preventDefault(); f() }
  if (e.code === 'Space' && !mod) { if (e.target.closest?.('button')) return; done(() => { spaceDown = true; refreshCursor() }); return }
  if (e.shiftKey && !mod && e.code === 'Digit1') return done(() => fitView())
  if (mod && !e.altKey) {
    if (e.code === 'Digit0' || e.code === 'Numpad0') return done(() => zoomAt(size.w / 2, size.h / 2, 1))
    if (e.code === 'Equal' || e.code === 'NumpadAdd') return done(() => zoomAt(size.w / 2, size.h / 2, view.z * 1.25))
    if (e.code === 'Minus' || e.code === 'NumpadSubtract') return done(() => zoomAt(size.w / 2, size.h / 2, view.z / 1.25))
    if (!edit) return
    if (letter === 'Z') return done(e.shiftKey ? redo : undo)
    if (letter === 'Y') return done(redo)
    if (letter === 'A') return done(() => { if (!gesture) { tool = 'select'; sel = new Set(els.map((x) => x.id)); refresh() } })
    if (letter === 'D') return done(() => { if (!gesture) duplicate() })
    return
  }
  if (!edit || mod || e.altKey) return
  if (e.key === 'Escape') { if (gesture) dropGesture(); else if (sel.size) { sel = new Set(); refresh() } else if (tool !== 'select') setTool('select'); return }
  if (gesture) return
  if (e.key === 'Delete' || e.key === 'Backspace') { if (sel.size) done(() => removeEls(new Set(sel))); return }
  if (e.key === 'Enter' && sel.size === 1 && !isInk(selected()[0])) return done(() => openEditor(selected()[0]))
  if (e.key === ']' || e.key === '[') { if (sel.size) done(() => reorder(e.key === ']')); return }
  const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
  if (step && sel.size) return done(() => { const k = e.shiftKey ? 10 : 1; change(shiftSelected(els, byId(), step[0] * k, step[1] * k)) })
  const tl = !e.shiftKey && TOOLS.find((x) => x && x[1] === letter)
  if (tl) done(() => setTool(tl[0]))
}
