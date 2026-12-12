import type { FigureMark } from '@/lib/shapes'

function Mark({ mark }: { mark: FigureMark }) {
  if ('arrow' in mark) {
    const [x1, y1, x2, y2] = mark.arrow
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
    return <g transform={`translate(${x2} ${y2}) rotate(${angle})`}><path d={`M${-Math.hypot(x2 - x1, y2 - y1)} 0H-2M-11 -9L-2 0L-11 9`} fill="none" stroke="var(--text)" strokeWidth={5} /></g>
  }
  const [x, y, w, h] = mark.box
  const fill = mark.cut ? 'var(--bg)' : 'var(--shape)'
  switch (mark.shape) {
    case 'circle': return <ellipse data-shape="circle" cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill={fill} />
    case 'triangle': return <path data-shape="triangle" d={`M${x + w / 2} ${y}L${x + w} ${y + h}H${x}z`} fill={fill} />
    case 'ring': return <ellipse data-shape="ring" cx={x + w / 2} cy={y + h / 2} rx={w / 2 - 4} ry={h / 2 - 4} fill="none" stroke="var(--shape)" strokeWidth={8} />
    case 'frame': return <rect data-shape="frame" x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="none" stroke="var(--shape)" strokeWidth={6} />
    default: return <rect data-shape={mark.shape} x={x} y={y} width={w} height={h} fill={fill} />
  }
}

/** A pattern's picture, so it can be recognised before its name is read. The name always stands beside it. */
export function PatternFigure({ marks, className }: { marks: readonly FigureMark[]; className?: string }) {
  return <svg viewBox="0 0 200 130" aria-hidden className={className}>{marks.map((mark, i) => <Mark key={i} mark={mark} />)}</svg>
}
