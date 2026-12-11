import { parseInline } from '@/lib/inline'

export function Inline({ text }: { text: string }) {
  return parseInline(text).map((part, i) => {
    if (part.kind === 'code') return <code key={i} className="rounded bg-inset px-1 py-0.5 font-mono text-[0.88em] text-fg">{part.text}</code>
    if (part.kind === 'strong') return <strong key={i} className="font-semibold text-fg">{part.text}</strong>
    return part.text
  })
}
