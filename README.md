# Canvas for offidia

Handwritten notes, diagrams and an infinite canvas for [offidia](https://github.com/cr545l/offidia), the note app that lives in a single HTML file. Made for [offidia#42](https://github.com/cr545l/offidia/issues/42).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/canvas-dark.png">
  <img src="docs/canvas-light.png" alt="A canvas page in offidia: a handwritten title with highlighter, a flowchart with attached arrows, and a sticky note">
</picture>

- **Canvas page**: a full page to write and draw on, from the sidebar's **+** menu.
- **Drawing block**: a smaller canvas inside any page, with `/Drawing`. Drag its bottom edge to change the height.

Everything is saved inside the document. The plugin asks for no permissions: it cannot read your notes or use the network.

## Install

In offidia, open **Settings (Ctrl+,) › Plugins › Install…**:

- **From URL…**: `https://github.com/cr545l/offidia-plugin-canvas`
- **From file…**: [`dist/canvas.json`](dist/canvas.json)

## What it does

- **Ink**: pen and highlighter with pressure, smoothing and a line that thins with speed when there is no pressure sensor.
- **Pens and fingers**: once a pen is used, fingers only move and zoom the canvas, and a resting palm is ignored. A button in the toolbar lets fingers draw again. The pen's eraser end and side button erase.
- **Diagrams**: rectangles, ellipses, diamonds, sticky notes, lines and arrows. An arrow that ends on a shape stays attached when the shape moves. Double-click a shape or an arrow to label it.
- **Canvas**: pan and zoom without edges; dots, grid, lines or a plain background.
- **Editing**: rectangle and lasso selection, move, resize, restyle, duplicate, reorder, copy and paste between canvases, undo and redo.
- **In offidia**: labels and text are found by search, colors follow light and dark mode, and **Copy as image** gives a picture to paste into a page.

| Keys | |
| --- | --- |
| `V` `S` `H` | Select, lasso, move the canvas |
| `P` `M` `E` | Pen, highlighter, eraser |
| `R` `O` `D` `A` `L` `T` `N` | Rectangle, ellipse, diamond, arrow, line, text, sticky note |
| `Space` + drag, wheel, two fingers | Move the canvas |
| `Ctrl` + wheel, `Ctrl` `+` / `-` / `0`, `Shift` `1` | Zoom, 100%, show everything |
| `Shift` while drawing or moving | Square, 15° steps, straight move |
| `Enter`, `Delete`, `[` `]`, arrows | Edit the label, delete, send back or front, nudge |

## Limits

- One canvas holds up to 250,000 characters of data, a little under offidia's limit for a block. That is roughly 2,800 letter-sized pen strokes. The toolbar shows how full it is from 70%.
- There are no images on the canvas, no rotation, and no links from the canvas to other pages. The eraser removes whole strokes.
- Undo inside the canvas goes stroke by stroke. offidia's own undo sees the strokes that were saved together as one step.

## Development

```
src/*.js           the source, joined in name order
main.js            generated: what offidia runs
dist/canvas.json   generated: the one-file bundle
tools/build.mjs    writes both; --check fails when they are out of date
tests/             unit tests, and browser tests in a real offidia
```

```sh
node tools/build.mjs
node --test tests/unit.test.mjs
OFFIDIA_HTML=…/offidia.html OFFIDIA_PLAYWRIGHT=…/node_modules/playwright-core node tests/e2e.mjs
```

The data format is described at the top of [`src/10-codec.js`](src/10-codec.js).
