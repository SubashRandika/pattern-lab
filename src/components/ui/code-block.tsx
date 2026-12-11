import type { CodeLine, LineRange } from '@/lib/code'

/** The lines inside a code box. Marked lines have a bar as well as a tint. */
export function CodeLines({ code, marks = [], numbered = false }: { code: CodeLine[]; marks?: LineRange[]; numbered?: boolean }) {
  return (
    <code className="inline-block min-w-full">
      {code.map((line, i) => {
        const marked = marks.some(([from, to]) => i + 1 >= from && i + 1 <= to)
        const Line = marked ? 'mark' : 'span'
        return (
          <Line key={i} className={`block min-h-6 border-l-2 px-4 text-fg ${marked ? 'border-accent bg-accent-soft' : 'border-transparent bg-transparent'}`}>
            {numbered && <span aria-hidden className="mr-4 inline-block w-6 select-none text-right text-fg-3">{i + 1}</span>}
            {line.map((piece, j) => (piece.color ? <span key={j} style={{ color: piece.color }}>{piece.text}</span> : piece.text))}
          </Line>
        )
      })}
    </code>
  )
}

export function CodeBlock({ title, code, marks, numbered }: { title: string; code: CodeLine[]; marks?: LineRange[]; numbered?: boolean }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-card border border-line bg-code">
      <figcaption className="border-b border-line px-4 py-2 font-mono text-xs text-fg-2">{title}</figcaption>
      <pre tabIndex={0} role="region" aria-label={`Code: ${title}`} className="overflow-x-auto py-3 font-mono text-[13px] leading-6"><CodeLines code={code} marks={marks} numbered={numbered} /></pre>
    </figure>
  )
}
