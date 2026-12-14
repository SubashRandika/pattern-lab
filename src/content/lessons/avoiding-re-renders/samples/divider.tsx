/** The line between two panels. Drag it, or focus it and press the arrow keys. */
export function Divider({ width, onResize }: { width: number; onResize: (width: number) => void }) {
  const resize = (next: number) => onResize(Math.min(480, Math.max(200, Math.round(next))))
  return (
    <div
      role="separator" aria-orientation="vertical" aria-label="Width of the summary"
      aria-valuenow={width} aria-valuemin={200} aria-valuemax={480} tabIndex={0}
      style={{ cursor: 'col-resize', touchAction: 'none', background: 'gray' }}
      onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
      onPointerMove={(event) => {
        const line = event.currentTarget
        if (line.hasPointerCapture(event.pointerId)) resize(width + event.clientX - line.getBoundingClientRect().left)
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') resize(width - 16)
        if (event.key === 'ArrowRight') resize(width + 16)
      }}
    />
  )
}
