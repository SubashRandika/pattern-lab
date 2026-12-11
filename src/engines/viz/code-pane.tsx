import { useEffect, useRef } from 'react'

/** Read-only code with some lines marked. Scrolls the marked lines into view inside its own box. */
export function CodePane({ title, code, lines }: { title: string; code: string; lines: readonly [number, number] | null }) {
  const box = useRef<HTMLPreElement>(null)
  useEffect(() => {
    const pre = box.current
    const mark = pre?.querySelector('mark')
    if (pre && mark) pre.scrollTop = mark.offsetTop - 48
  }, [title, lines])
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-code">
      <figcaption className="border-b border-line px-4 py-2 font-mono text-xs text-fg-2">{title}</figcaption>
      <pre ref={box} tabIndex={0} role="region" aria-label={`Code: ${title}`} className="relative max-h-80 overflow-auto py-3 font-mono text-[13px] leading-6">
        <code className="inline-block min-w-full">
          {code.split('\n').map((line, i) => {
            const marked = lines !== null && i + 1 >= lines[0] && i + 1 <= lines[1]
            const Line = marked ? 'mark' : 'span'
            return <Line key={i} className={`block min-h-6 border-l-2 px-4 text-fg ${marked ? 'border-accent bg-accent-soft' : 'border-transparent bg-transparent'}`}>{line}</Line>
          })}
        </code>
      </pre>
    </figure>
  )
}
