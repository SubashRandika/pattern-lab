import { RangeSetBuilder, type Extension } from '@codemirror/state'
import { Decoration, EditorView, GutterMarker, ViewPlugin, gutter, type DecorationSet, type ViewUpdate } from '@codemirror/view'
import { declaredName } from '@/lib/code'
import { shapeIcons, shapeOf, type Cast, type Shape } from '@/lib/shapes'

class ShapeMarker extends GutterMarker {
  constructor(readonly shape: Shape) { super() }
  eq(other: ShapeMarker) { return other.shape === this.shape }
  toDOM() {
    const icon = document.createElement('span')
    icon.dataset.shape = this.shape
    const { d, hollow } = shapeIcons[this.shape]
    icon.innerHTML = `<svg viewBox="0 0 20 20" width="12" height="12" aria-hidden="true"><path d="${d}" fill="${hollow ? 'none' : 'var(--shape)'}" stroke="${hollow ? 'var(--shape)' : 'var(--shape-line)'}" stroke-width="${hollow ? 4 : 0.8}"/></svg>`
    return icon
  }
}

/** A part's shape beside the line that defines it, as in the lesson's other code. */
export function shapeGutter(cast: Cast): Extension {
  return gutter({
    class: 'cm-shapes',
    lineMarker(view, line) {
      const name = declaredName(view.state.doc.lineAt(line.from).text)
      const shape = name && shapeOf(cast, name)
      return shape ? new ShapeMarker(shape) : null
    },
    lineMarkerChange: (update) => update.docChanged,
  })
}

function guides(view: EditorView): DecorationSet {
  const marks = new RangeSetBuilder<Decoration>()
  for (const { from, to } of view.visibleRanges) {
    for (let at = from; at <= to;) {
      const line = view.state.doc.lineAt(at)
      const indent = /^ */.exec(line.text)![0].length
      if (indent > 0) marks.add(line.from, line.from, Decoration.line({ class: 'cm-guides', attributes: { style: `--indent:${indent}` } }))
      at = line.to + 1
    }
  }
  return marks.finish()
}

export const indentGuides: Extension = ViewPlugin.fromClass(class {
  decorations: DecorationSet
  constructor(view: EditorView) { this.decorations = guides(view) }
  update(update: ViewUpdate) { if (update.docChanged || update.viewportChanged) this.decorations = guides(update.view) }
}, { decorations: (plugin) => plugin.decorations })
