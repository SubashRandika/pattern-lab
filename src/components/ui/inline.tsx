import { parseInline } from '@/lib/inline'
import { shapeOf, type Cast } from '@/lib/shapes'
import { ShapeName } from './shape'

/** Lesson text. A name in backticks gets its shape when the lesson's cast has it. */
export function Inline({ text, cast = {} }: { text: string; cast?: Cast }) {
  return parseInline(text).map((part, i) => {
    const shape = part.kind === 'code' ? shapeOf(cast, part.text) : undefined
    if (shape) return <ShapeName key={i} shape={shape}>{part.text}</ShapeName>
    if (part.kind === 'code') return <code key={i} className="rounded-sm bg-surface px-1 py-0.5 font-mono text-[0.86em] text-fg">{part.text}</code>
    if (part.kind === 'strong') return <strong key={i} className="font-bold text-fg">{part.text}</strong>
    return part.text
  })
}
