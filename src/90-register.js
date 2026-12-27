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
