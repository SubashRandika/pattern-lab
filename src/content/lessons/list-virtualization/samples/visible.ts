/**
 * The rows to draw: those in view, and `overscan` more on each side, so that a quick scroll finds them ready.
 * `last` is not included, as with `slice`.
 */
export function visibleRows(top: number, height: number, rowHeight: number, count: number, overscan: number) {
  const inView = Math.ceil(height / rowHeight)
  const first = Math.max(0, top - overscan)
  const last = Math.min(count, top + inView + overscan)
  return { first, last }
}

/** The first row in view, for a box scrolled by `scrollTop` pixels. */
export const topRow = (scrollTop: number, rowHeight: number) => Math.floor(scrollTop / rowHeight)
