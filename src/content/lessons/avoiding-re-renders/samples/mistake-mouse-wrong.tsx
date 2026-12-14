export function Divider({ width, onResize }: { width: number; onResize: (width: number) => void }) {
  return (
    <div
      style={{ cursor: 'col-resize', touchAction: 'none', background: 'gray' }}
      onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
      onPointerMove={(event) => {
        const line = event.currentTarget
        if (line.hasPointerCapture(event.pointerId)) onResize(width + event.clientX - line.getBoundingClientRect().left)
      }}
    />
  )
}
