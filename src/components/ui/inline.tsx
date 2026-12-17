import { parseInline, type InlinePart } from '@/lib/inline'
import { shapeOf, type Cast } from '@/lib/shapes'
import { ShapeName } from './shape'

const show = (parts: InlinePart[], cast: Cast) => parts.map((part, i) => {
  if (part.kind === 'text') return part.text
  if (part.kind === 'strong') return <strong key={i} className="font-bold text-fg">{show(part.parts, cast)}</strong>
  const shape = shapeOf(cast, part.text)
  if (shape) return <ShapeName key={i} shape={shape}>{part.text}</ShapeName>
  return <code key={i} className="rounded-sm bg-surface px-1 py-0.5 font-mono text-[0.86em] text-fg">{part.text}</code>
})

/** Lesson text. A name in backticks gets its shape when the lesson's cast has it. */
export function Inline({ text, cast = {} }: { text: string; cast?: Cast }) {
  return show(parseInline(text), cast)
}
