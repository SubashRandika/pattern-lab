import type { ReactNode } from 'react'
import { shapeIcons, type Shape } from '@/lib/shapes'

/** Decoration only: always show it beside the part's name. */
export function ShapeIcon({ shape, className }: { shape: Shape; className?: string }) {
  const { d, hollow } = shapeIcons[shape]
  return (
    <svg viewBox="0 0 20 20" aria-hidden data-shape={shape} className={className}>
      <path d={d} fill={hollow ? 'none' : 'var(--shape)'} stroke={hollow ? 'var(--shape)' : shape === 'triangle' ? 'var(--shape-line)' : 'none'} strokeWidth={hollow ? 4 : 1.6} strokeLinejoin={hollow ? 'miter' : 'round'} />
    </svg>
  )
}

/** The name of a lesson's part, with its shape. */
export function ShapeName({ shape, children }: { shape: Shape; children: ReactNode }) {
  return <span data-shape={shape} className="shape-name whitespace-nowrap font-bold"><ShapeIcon shape={shape} className="mr-[0.18em] inline-block size-[0.82em] align-[-0.07em]" />{children}</span>
}
