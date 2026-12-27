// ---- State, undo, saving --------------------------------------------------------------------------------
// One frame shows one drawing, so the state is module-wide.
let ctx = null // offidia's block context (data, edit, page, update)
let els = [], bg = 'dots', newer = false
let sel = new Set() // selected ids
let undoStack = [], redoStack = []
const view = { x: 0, y: 0, z: 1 } // top left corner in drawing units, zoom
let gesture = null // the drag in progress: { move(e, points), end(e), cancel(), keepOnSync? }
let editing = null // the open text editor
let mapCache = null, mapOf = null

const canEdit = () => !!ctx && ctx.edit && !newer
const byId = () => { if (mapOf !== els) { mapOf = els; mapCache = new Map(els.map((e) => [e.id, e])) } return mapCache }
const bounds = (el) => boundsOf(el, byId(), textBox)
const selected = () => els.filter((e) => sel.has(e.id))
const selBounds = () => unionBounds(selected().map(bounds))
const toast = (s) => { offidia.ui.toast(s).catch(() => {}) }

/** Ends one change that started from `before` ({ els, bg }): one undo step, then save. Refused when the drawing would not fit. */
function commit(before) {
  if (before.els === els && before.bg === bg) return false
  if (sceneSize(els) > LIMIT && sceneSize(els) > sceneSize(before.els)) {
    els = before.els; bg = before.bg
    toast(t('full')); refresh()
    return false
  }
  undoStack.push(before)
  if (undoStack.length > 200) undoStack.shift()
  redoStack = []
  queueSave(); refresh()
  return true
}
const now = () => ({ els, bg })
function change(next, nextBg = bg) { const before = now(); els = next; bg = nextBg; return commit(before) }
function travel(from, to) {
  if (gesture || !from.length || !canEdit()) return
  to.push(now());
  ({ els, bg } = from.pop())
  sel = new Set([...sel].filter((id) => byId().has(id)))
  queueSave(); refresh()
}
const undo = () => travel(undoStack, redoStack)
const redo = () => travel(redoStack, undoStack)

function removeEls(ids) {
  const before = byId()
  sel = new Set([...sel].filter((id) => !ids.has(id)))
  change(freeLines(els.filter((e) => !ids.has(e.id)), before))
}
const editSelected = (fn) => change(els.map((e) => (sel.has(e.id) ? fn(e) : e)))

// Saving. Every ctx.update is an undo step of the whole document in offidia, so strokes written in one go are saved together:
// after a short pause, at the latest every few seconds, and at once when the pointer or the focus leaves the frame.
const SAVE_IDLE = 700, SAVE_MAX = 4000
let saveTimer = 0, dirtySince = 0, synced = ''
const inflight = new Set()
function queueSave() {
  if (!dirtySince) dirtySince = Date.now()
  clearTimeout(saveTimer)
  saveTimer = setTimeout(flush, Math.max(0, Math.min(SAVE_IDLE, dirtySince + SAVE_MAX - Date.now())))
}
function flush() {
  clearTimeout(saveTimer)
  if (!dirtySince || !canEdit()) return
  dirtySince = 0
  const data = packScene(bg, els), text = JSON.stringify(data)
  if (text === synced) return
  synced = text
  inflight.add(text)
  const words = els.map((e) => e.t).filter(Boolean).join('\n') // offidia searches and exports this text
  ctx.update(data, { text: words || t('snap', { n: els.length }) })
    .catch((err) => { if (synced === text) synced = ''; if (!dirtySince) dirtySince = Date.now(); toast(t('saveFail', { why: err.message })) })
    .finally(() => inflight.delete(text))
}
/** Data from offidia: the first render, its own undo, a sync. True when the drawing was replaced */
function receive(data) {
  const text = JSON.stringify(data ?? null)
  if (text === synced || inflight.has(text)) return false // our own save coming back
  if (gesture && !gesture.keepOnSync) { gesture.cancel(); gesture = null }
  if (editing) closeEditor(false)
  clearTimeout(saveTimer); dirtySince = 0
  synced = text;
  ({ els, bg, newer } = unpackScene(data))
  sel = new Set(); undoStack = []; redoStack = []
  return true
}

// ---- The view ----
const toWorld = (sx, sy) => [view.x + sx / view.z, view.y + sy / view.z]
const toScreen = (x, y) => [(x - view.x) * view.z, (y - view.y) * view.z]
const MIN_Z = 0.1, MAX_Z = 8
function zoomAt(sx, sy, z) {
  const [x, y] = toWorld(sx, sy)
  view.z = clamp(z, MIN_Z, MAX_Z); view.x = x - sx / view.z; view.y = y - sy / view.z
  refresh()
}
/** first: opening a drawing. Long notes then start at their top at a readable size, not as one tiny overview */
function fitView(first = false) {
  const b = unionBounds(els.map(bounds)), pad = 32, top = ctx.edit ? 64 : 32
  if (!b || !size.w) { Object.assign(view, { x: 0, y: 0, z: 1 }); refresh(); return }
  const w = Math.max(1, b[2] - b[0]), h = Math.max(1, b[3] - b[1]), aw = Math.max(40, size.w - pad * 2), ah = Math.max(40, size.h - top - pad)
  view.z = clamp(Math.min(aw / w, ah / h, 1), first ? 0.5 : MIN_Z, MAX_Z)
  view.x = b[0] - (pad + Math.max(0, aw - w * view.z) / 2) / view.z
  view.y = b[1] - (top + Math.max(0, ah - h * view.z) / 2) / view.z
  refresh()
}
