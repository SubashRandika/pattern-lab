import type { CSSProperties } from 'react'
import { enclosing, textOf, type CodeLine, type LineRange } from '@/lib/code'
import { ShapeIcon, ShapeName } from './shape'

const indentOf = (line: CodeLine) => /^ */.exec(textOf(line))![0].length

/** Lines as an editor shows them: numbers, indent guides, and a part's shape beside the line that defines it. */
function CodeLines({ code, marks }: { code: CodeLine[]; marks: readonly LineRange[] }) {
  return (
    <code className="inline-block min-w-full">
      {code.map((line, i) => {
        const marked = marks.some(([from, to]) => i + 1 >= from && i + 1 <= to)
        const Line = marked ? 'mark' : 'span'
        const shape = line.find((piece) => piece.declares)?.shape
        return (
          <Line key={i} data-n={i + 1} className="code-line" style={{ '--indent': indentOf(line) } as CSSProperties}>
            {shape && <ShapeIcon shape={shape} />}
            {line.map((piece, j) => (piece.color || piece.shape
              ? <span key={j} data-shape={piece.shape} className={piece.shape && 'code-name'} style={piece.color ? { color: piece.color } : undefined}>{piece.text}</span>
              : piece.text))}
          </Line>
        )
      })}
    </code>
  )
}

type Props = {
  title: string
  code: CodeLine[]
  /** Lines to point out. When given, the panel also says which function they are in. */
  marks?: readonly LineRange[] | undefined
  /** Take the height of the space around it and scroll inside. */
  fill?: boolean
}

export function CodeBlock({ title, code, marks, fill = false }: Props) {
  const inside = marks?.[0] && enclosing(code, marks[0][0])
  return (
    <figure className={`flex min-w-0 flex-col bg-code ${fill ? 'h-full min-h-0' : 'border border-line'}`}>
      <figcaption className="flex shrink-0 overflow-x-auto bg-code-bar font-mono text-[13px]"><span className="border-t-2 border-square bg-code px-4 py-2.5">{title}</span></figcaption>
      {marks && (
        <p className="flex min-h-8 shrink-0 items-center gap-2 px-4 font-mono text-xs text-code-number">
          {title}{inside && <><span aria-hidden>›</span><span className="text-fg">{inside.shape ? <ShapeName shape={inside.shape}>{inside.name}</ShapeName> : inside.name}</span></>}
        </p>
      )}
      <pre tabIndex={0} role="region" aria-label={`Code: ${title}`} className={`relative overflow-auto py-2 font-mono text-[13px] leading-[22px] ${fill ? 'min-h-0 flex-1' : ''}`}><CodeLines code={code} marks={marks ?? []} /></pre>
    </figure>
  )
}
