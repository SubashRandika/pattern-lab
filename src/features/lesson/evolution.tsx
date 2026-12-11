'use client'
import { useState } from 'react'
import { CodeBlock } from '@/components/ui/code-block'
import { Inline } from '@/components/ui/inline'
import type { CodeLine, LineRange } from '@/lib/code'

export type EvolutionStep = { label: string; note: string; file: string; code: CodeLine[]; lines: LineRange | undefined }

/** Code that changes as requests arrive. The learner moves through the versions. */
export function Evolution({ steps }: { steps: EvolutionStep[] }) {
  const [index, setIndex] = useState(0)
  const step = steps[index]!
  return (
    <div className="rounded-card border border-line bg-surface p-4 md:p-5">
      <div role="group" aria-label="Versions" className="mb-4 flex flex-wrap gap-2">
        {steps.map((s, i) => (
          <button key={s.label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
            className="rounded-control border border-control px-3 py-1.5 text-left text-sm hover:bg-hover aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:font-medium">{s.label}</button>
        ))}
      </div>
      <p aria-live="polite" className="mb-3 text-fg-2"><Inline text={step.note} /></p>
      <CodeBlock title={step.file} code={step.code} marks={step.lines ? [step.lines] : []} />
    </div>
  )
}
