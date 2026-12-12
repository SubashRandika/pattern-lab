'use client'
import { useState, type ReactNode } from 'react'
import { CodeBlock } from '@/components/ui/code-block'
import { Inline } from '@/components/ui/inline'
import type { CodeLine, LineRange } from '@/lib/code'
import type { Cast } from '@/lib/shapes'
import { Row } from './row'

export type EvolutionStep = { label: string; note: string; file: string; code: CodeLine[]; lines: LineRange | undefined }

/** Code that changes as requests arrive. The learner moves through the versions. */
export function Evolution({ steps, cast, tall, children }: { steps: EvolutionStep[]; cast?: Cast; tall?: boolean; children?: ReactNode }) {
  const [index, setIndex] = useState(0)
  const step = steps[index]!
  return (
    <Row tall={tall} code={<CodeBlock fill title={step.file} code={step.code} marks={step.lines ? [step.lines] : []} />}>
      {children}
      <div>
        <div role="group" aria-label="Versions" className="border-t border-line">
          {steps.map((s, i) => (
            <button key={s.label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
              className="block w-full border-b border-l-[6px] border-b-line border-l-transparent px-3 py-2.5 text-left font-bold text-fg-2 hover:bg-hover hover:text-fg aria-pressed:border-l-accent aria-pressed:bg-surface aria-pressed:text-fg">{s.label}</button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 min-h-21"><Inline text={step.note} cast={cast} /></p>
      </div>
    </Row>
  )
}
