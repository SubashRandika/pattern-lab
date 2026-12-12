import type { CSSProperties } from 'react'
import { CircleAlert, CircleCheck } from 'lucide-react'
import { textOf, type CodeLine } from '@/lib/code'
import type { Choice } from './grade'

type Props = {
  title: string
  /** The id of the form the answer belongs to, so that Enter checks it. */
  form: string
  code: CodeLine[]
  value: Choice | null
  disabled: boolean
  /** Whether the chosen line is right, once checked. */
  right: boolean | null
  onChange: (line: Choice) => void
}

/** Code in which the learner picks one line. Each line is a radio button, so the arrow keys work. */
export function LinePicker({ title, form, code, value, disabled, right, onChange }: Props) {
  return (
    <figure className="flex h-full min-h-0 min-w-0 flex-col bg-code">
      <figcaption className="flex shrink-0 bg-code-bar font-mono text-[13px]"><span className="border-t-2 border-square bg-code px-4 py-2.5">{title}</span></figcaption>
      <div role="radiogroup" aria-labelledby="prompt" tabIndex={disabled ? 0 : undefined} className="min-h-0 flex-1 overflow-auto py-2 font-mono text-[13px] leading-[22px]">
        <div className="inline-block min-w-full">
          {code.map((line, i) => {
            const number = String(i + 1)
            const chosen = value === number
            const text = textOf(line)
            const Icon = right ? CircleCheck : CircleAlert
            const style = { '--indent': /^ */.exec(text)![0].length } as CSSProperties
            const words = <span className="whitespace-pre">{line.map((piece, j) => <span key={j} style={piece.color ? { color: piece.color } : undefined}>{piece.text}</span>)}</span>
            if (text.trim() === '') return <div key={number} data-n={number} className="code-line" style={style} />
            return (
              <label key={number} data-n={number} style={style}
                className={`code-line ${disabled ? '' : 'cursor-pointer'} has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-focus`}>
                <input type="radio" form={form} name="line" value={number} checked={chosen} disabled={disabled} onChange={() => onChange(number)} className="sr-only" />
                <span className="sr-only">Line {number}: </span>
                {chosen && right !== null && <Icon aria-label={right ? 'Right' : 'Not right'} role="img" className={`absolute left-11 top-0.5 size-4 ${right ? 'text-success' : 'text-error'}`} />}
                {words}
              </label>
            )
          })}
        </div>
      </div>
    </figure>
  )
}
