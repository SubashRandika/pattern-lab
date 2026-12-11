import { useEffect, useRef } from 'react'
import { CodeLines } from '@/components/ui/code-block'
import type { CodeLine, LineRange } from '@/lib/code'

/** Code that scrolls its marked lines into view, inside its own box. */
export function CodePane({ title, code, lines }: { title: string; code: CodeLine[]; lines: LineRange | null }) {
  const box = useRef<HTMLPreElement>(null)
  useEffect(() => {
    const pre = box.current
    const mark = pre?.querySelector('mark')
    if (pre && mark) pre.scrollTop = mark.offsetTop - 48
  }, [title, lines])
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-code">
      <figcaption className="border-b border-line px-4 py-2 font-mono text-xs text-fg-2">{title}</figcaption>
      <pre ref={box} tabIndex={0} role="region" aria-label={`Code: ${title}`} className="relative max-h-80 overflow-auto py-3 font-mono text-[13px] leading-6"><CodeLines code={code} marks={lines ? [lines] : []} /></pre>
    </figure>
  )
}
