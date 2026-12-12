import { useEffect, useRef } from 'react'
import { CodeBlock } from '@/components/ui/code-block'
import type { CodeLine, LineRange } from '@/lib/code'

/** Code that scrolls its marked lines into view, inside its own box. */
export function CodePane({ title, code, lines }: { title: string; code: CodeLine[]; lines: LineRange | null }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const pre = box.current?.querySelector('pre')
    const mark = pre?.querySelector('mark')
    if (pre && mark) pre.scrollTop = mark.offsetTop - 66
  }, [title, lines])
  return <div ref={box} className="h-full min-h-0"><CodeBlock fill title={title} code={code} marks={lines ? [lines] : []} /></div>
}
