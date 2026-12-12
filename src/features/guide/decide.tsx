'use client'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Inline } from '@/components/ui/inline'
import type { Guide } from '@/content/schema'
import type { Cast } from '@/lib/shapes'
import { walk } from './walk'

/** A few questions that lead to a choice, one at a time. Nothing is recorded. */
export function Decide({ questions, cast }: { questions: Guide['decide']; cast: Cast }) {
  const [picked, setPicked] = useState<number[]>([])
  const { said, next, choice } = walk(questions, picked)
  // After an answer the focus moves to what it led to, which also has it read out.
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  useEffect(() => { if (moved.current) heading.current?.focus() }, [picked])
  const go = (to: number[]) => { moved.current = true; setPicked(to) }

  return (
    <div className="max-w-[46rem] space-y-6">
      {said.length > 0 && (
        <ol aria-label="Your answers" className="border-t border-line">
          {said.map(({ question, answer }) => <li key={question.id} className="border-b border-line py-2.5"><span className="text-fg-2"><Inline text={question.ask} cast={cast} /></span> <strong><Inline text={answer.text} cast={cast} /></strong></li>)}
        </ol>
      )}
      {next && (
        <div role="group" aria-labelledby="question">
          <h3 ref={heading} id="question" tabIndex={-1} className="mb-4 text-2xl leading-8 outline-none"><Inline text={next.ask} cast={cast} /></h3>
          <ul className="border-t border-line">
            {next.answers.map((answer, i) => (
              <li key={answer.text} className="border-b border-line">
                <button type="button" onClick={() => go([...picked, i])} className="block w-full px-3 py-3 text-left font-bold hover:bg-hover"><Inline text={answer.text} cast={cast} /></button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {choice && (
        <div className="bg-surface p-5">
          <h3 ref={heading} tabIndex={-1} className="text-3xl outline-none"><Inline text={choice.choose} cast={cast} /></h3>
          <p className="mt-2 text-lg"><Inline text={choice.because} cast={cast} /></p>
        </div>
      )}
      {said.length > 0 && <div className="flex flex-wrap gap-3"><Button size="sm" onClick={() => go(picked.slice(0, -1))}>Change the last answer</Button><Button size="sm" variant="ghost" onClick={() => go([])}>Start again</Button></div>}
    </div>
  )
}
