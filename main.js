// Canvas: handwriting, diagrams and an infinite canvas for offidia.
// Generated from src/ by tools/build.mjs. Edit the files there.

// ---- Words --------------------------------------------------------------------------------------------
const t = offidia.i18n({
  en: {
    page: 'Canvas', block: 'Drawing', kw: 'handwriting draw ink pen diagram whiteboard', snap: 'Drawing ({n} items)', empty: 'Write, draw or add a shape', emptyView: 'Empty canvas',
    select: 'Select', lasso: 'Lasso', hand: 'Move the canvas', pen: 'Pen', highlighter: 'Highlighter', eraser: 'Eraser', rect: 'Rectangle', ellipse: 'Ellipse', diamond: 'Diamond', arrow: 'Arrow', line: 'Line', text: 'Text', note: 'Sticky note',
    color: 'Color {n}', size: 'Size {n}', fill: 'Fill', dash: 'Dashed line', bg: 'Background: {name}', dots: 'dots', grid: 'grid', lines: 'lines', plain: 'plain', finger: 'Draw with a finger',
    undo: 'Undo', redo: 'Redo', zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomReset: 'Zoom to 100%', fit: 'Show everything', del: 'Delete', dup: 'Duplicate', front: 'Bring to front', back: 'Send to back', image: 'Copy as image',
    copied: 'Copied as an image. Paste it into a page or another app.', copyFail: 'The browser did not allow copying.', full: 'This canvas is full. Continue on a new canvas.', used: '{n}% full', saveFail: 'The drawing was not saved: {why}', newer: 'Made with a newer version of Canvas. Update the plugin to edit it.',
  },
  ko: {
    page: '캔버스', block: '그림', kw: '손글씨 필기 그리기 펜 다이어그램 화이트보드', snap: '그림 (항목 {n}개)', empty: '쓰거나 그리거나 도형을 넣어 보세요', emptyView: '빈 캔버스',
    select: '선택', lasso: '올가미', hand: '캔버스 이동', pen: '펜', highlighter: '형광펜', eraser: '지우개', rect: '사각형', ellipse: '타원', diamond: '마름모', arrow: '화살표', line: '선', text: '텍스트', note: '스티커 메모',
    color: '색 {n}', size: '굵기 {n}', fill: '채우기', dash: '점선', bg: '배경: {name}', dots: '점', grid: '모눈', lines: '줄', plain: '없음', finger: '손가락으로 그리기',
    undo: '실행 취소', redo: '다시 실행', zoomIn: '확대', zoomOut: '축소', zoomReset: '100%로 보기', fit: '모두 보기', del: '삭제', dup: '복제', front: '맨 앞으로', back: '맨 뒤로', image: '이미지로 복사',
    copied: '이미지로 복사했습니다. 페이지나 다른 앱에 붙여넣으세요.', copyFail: '브라우저가 복사를 허용하지 않았습니다.', full: '이 캔버스가 가득 찼습니다. 새 캔버스에 이어서 그리세요.', used: '{n}% 사용', saveFail: '그림을 저장하지 못했습니다: {why}', newer: '더 새 버전의 캔버스로 만든 그림입니다. 편집하려면 플러그인을 업데이트하세요.',
  },
  ja: {
    page: 'キャンバス', block: '図', kw: '手書き 描画 ペン 図 ホワイトボード', snap: '図（{n}項目）', empty: '書く、描く、図形を追加する', emptyView: '空のキャンバス',
    select: '選択', lasso: '投げ縄', hand: 'キャンバスを移動', pen: 'ペン', highlighter: '蛍光ペン', eraser: '消しゴム', rect: '四角形', ellipse: '楕円', diamond: 'ひし形', arrow: '矢印', line: '線', text: 'テキスト', note: '付箋',
    color: '色 {n}', size: '太さ {n}', fill: '塗りつぶし', dash: '破線', bg: '背景: {name}', dots: 'ドット', grid: '方眼', lines: '罫線', plain: 'なし', finger: '指で描く',
    undo: '元に戻す', redo: 'やり直す', zoomIn: '拡大', zoomOut: '縮小', zoomReset: '100%で表示', fit: 'すべて表示', del: '削除', dup: '複製', front: '最前面へ', back: '最背面へ', image: '画像としてコピー',
    copied: '画像としてコピーしました。ページや他のアプリに貼り付けてください。', copyFail: 'ブラウザがコピーを許可しませんでした。', full: 'このキャンバスはいっぱいです。新しいキャンバスに続けてください。', used: '{n}% 使用', saveFail: '図を保存できませんでした: {why}', newer: 'より新しいバージョンのキャンバスで作られています。編集するにはプラグインを更新してください。',
  },
  zh: {
    page: '画布', block: '绘图', kw: '手写 绘画 笔 图表 白板', snap: '绘图（{n} 项）', empty: '书写、绘画或添加形状', emptyView: '空白画布',
    select: '选择', lasso: '套索', hand: '移动画布', pen: '钢笔', highlighter: '荧光笔', eraser: '橡皮擦', rect: '矩形', ellipse: '椭圆', diamond: '菱形', arrow: '箭头', line: '直线', text: '文本', note: '便签',
    color: '颜色 {n}', size: '粗细 {n}', fill: '填充', dash: '虚线', bg: '背景：{name}', dots: '点阵', grid: '方格', lines: '横线', plain: '无', finger: '用手指绘画',
    undo: '撤销', redo: '重做', zoomIn: '放大', zoomOut: '缩小', zoomReset: '缩放至 100%', fit: '显示全部', del: '删除', dup: '复制一份', front: '置于顶层', back: '置于底层', image: '复制为图片',
    copied: '已复制为图片，可粘贴到页面或其他应用。', copyFail: '浏览器不允许复制。', full: '此画布已满，请在新画布上继续。', used: '已用 {n}%', saveFail: '绘图未能保存：{why}', newer: '由更新版本的画布创建。请更新插件后再编辑。',
  },
  es: {
    page: 'Lienzo', block: 'Dibujo', kw: 'escritura a mano dibujar lápiz diagrama pizarra', snap: 'Dibujo ({n} elementos)', empty: 'Escribe, dibuja o añade una forma', emptyView: 'Lienzo vacío',
    select: 'Seleccionar', lasso: 'Lazo', hand: 'Mover el lienzo', pen: 'Bolígrafo', highlighter: 'Marcador', eraser: 'Borrador', rect: 'Rectángulo', ellipse: 'Elipse', diamond: 'Rombo', arrow: 'Flecha', line: 'Línea', text: 'Texto', note: 'Nota adhesiva',
    color: 'Color {n}', size: 'Grosor {n}', fill: 'Relleno', dash: 'Línea discontinua', bg: 'Fondo: {name}', dots: 'puntos', grid: 'cuadrícula', lines: 'líneas', plain: 'liso', finger: 'Dibujar con el dedo',
    undo: 'Deshacer', redo: 'Rehacer', zoomIn: 'Acercar', zoomOut: 'Alejar', zoomReset: 'Ver al 100 %', fit: 'Mostrar todo', del: 'Eliminar', dup: 'Duplicar', front: 'Traer al frente', back: 'Enviar al fondo', image: 'Copiar como imagen',
    copied: 'Copiado como imagen. Pégalo en una página o en otra aplicación.', copyFail: 'El navegador no permitió copiar.', full: 'Este lienzo está lleno. Continúa en un lienzo nuevo.', used: '{n} % usado', saveFail: 'No se guardó el dibujo: {why}', newer: 'Creado con una versión más nueva de Lienzo. Actualiza el plugin para editarlo.',
  },
  fr: {
    page: 'Canevas', block: 'Dessin', kw: 'écriture manuscrite dessiner stylo diagramme tableau blanc', snap: 'Dessin ({n} éléments)', empty: 'Écrivez, dessinez ou ajoutez une forme', emptyView: 'Canevas vide',
    select: 'Sélectionner', lasso: 'Lasso', hand: 'Déplacer le canevas', pen: 'Stylo', highlighter: 'Surligneur', eraser: 'Gomme', rect: 'Rectangle', ellipse: 'Ellipse', diamond: 'Losange', arrow: 'Flèche', line: 'Ligne', text: 'Texte', note: 'Note adhésive',
    color: 'Couleur {n}', size: 'Épaisseur {n}', fill: 'Remplissage', dash: 'Pointillés', bg: 'Fond : {name}', dots: 'points', grid: 'quadrillage', lines: 'lignes', plain: 'uni', finger: 'Dessiner avec le doigt',
    undo: 'Annuler', redo: 'Rétablir', zoomIn: 'Zoom avant', zoomOut: 'Zoom arrière', zoomReset: 'Afficher à 100 %', fit: 'Tout afficher', del: 'Supprimer', dup: 'Dupliquer', front: 'Mettre au premier plan', back: 'Mettre à l’arrière-plan', image: 'Copier comme image',
    copied: 'Copié comme image. Collez-la dans une page ou une autre application.', copyFail: 'Le navigateur n’a pas autorisé la copie.', full: 'Ce canevas est plein. Continuez sur un nouveau canevas.', used: '{n} % utilisé', saveFail: 'Le dessin n’a pas été enregistré : {why}', newer: 'Créé avec une version plus récente de Canevas. Mettez le plugin à jour pour le modifier.',
  },
})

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

// ---- Registration ---------------------------------------------------------------------------------------
if (offidia.context === 'block') {
  window.addEventListener('keydown', onKey)
  window.addEventListener('keyup', (e) => { if (e.code === 'Space') { spaceDown = false; if (ui) refreshCursor() } })
  window.addEventListener('copy', (e) => onCopy(e, false))
  window.addEventListener('cut', (e) => onCopy(e, true))
  window.addEventListener('paste', onPaste)
  // Leaving the frame: save what is waiting
  window.addEventListener('blur', () => { spaceDown = false; if (ctx) { active = false; flush(); refresh() } })
  window.addEventListener('pagehide', flush)
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush() })
  document.documentElement.addEventListener('pointerleave', () => { if (!gesture) flush() })
  offidia.on('theme', () => { textCache = new WeakMap(); refresh() })
}

const def = {
  data: { v: FORMAT, bg: 'dots', els: [] },
  render(root, c) {
    ctx = c
    receive(c.data)
    tool = els.length || !c.edit ? 'select' : 'pen'
    build(root); measureSize(); refresh()
    if (newer) toast(t('newer'))
  },
  update(root, c) {
    const wasEdit = ctx.edit
    ctx = c
    if (wasEdit && !c.edit) { if (gesture && !gesture.pan) dropGesture(); closeEditor(false); sel = new Set() }
    receive(c.data)
    refresh()
  },
}
offidia.pages.define('canvas', { ...def, name: t('page'), icon: 'pen-tool' })
offidia.blocks.define('drawing', { ...def, name: t('block'), icon: 'pencil' })
offidia.slash.add({ id: 'drawing', label: t('block'), block: 'drawing', icon: 'pencil', keywords: 'drawing sketch canvas handwriting diagram whiteboard ' + t('kw'), data: def.data })
