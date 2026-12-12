'use client'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Status } from '@/components/ui/display'
import { PatternFigure } from '@/components/ui/pattern-figure'
import { challengeLabels, difficultyLabels } from '@/content/labels'
import type { Challenge, Topic } from '@/content/schema'
import { rules } from '@/engines/progress/rules'
import { bestScore, challengeStatus } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'

export type ArenaItem = { topic: Topic; questions: number; challenge: { title: string; kind: Challenge['kind']; goal: string } | undefined }

function Entry({ href, title, topic, children, result }: { href: string; title: string; topic: Topic; children: ReactNode; result: ReactNode }) {
  return (
    <li className="group relative grid items-center gap-x-8 gap-y-3 border-b border-line py-6 md:grid-cols-[8rem_minmax(0,1fr)_14rem]">
      <PatternFigure marks={topic.figure} className="h-20 w-32" />
      <div>
        <h3 className="text-2xl"><Link href={href} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{title}</Link></h3>
        {children}
      </div>
      <div className="md:text-right">{result}</div>
    </li>
  )
}

/** Every challenge and assessment, with the learner's results. The work itself happens inside each lesson. */
export function Arena({ items }: { items: ArenaItem[] }) {
  const { evidence, status } = useProgress()
  const hidden = status === 'loading' ? 'invisible' : ''

  return (
    <div className="space-y-14">
      <section aria-labelledby="coding">
        <h2 id="coding" className="text-3xl">Coding challenges</h2>
        <p className="mb-5 mt-1 text-fg-2">Change real components. Your code is run, used like a visitor would use it, and checked.</p>
        <ul className="border-t-[3px] border-fg">
          {items.map(({ topic, challenge }) => {
            if (!challenge) return null
            const { title, kind, goal } = challenge
            const { passed, passedAlone, best } = challengeStatus(evidence, topic.id)
            return (
              <Entry key={topic.id} topic={topic} title={title} href={`/patterns/${topic.slug}/challenge`}
                result={<p className={hidden}>{passed ? <Status tone="success">{passedAlone ? 'Solved' : 'Solved with help'}</Status> : best ? `Best try: ${best.passed} of ${best.total} checks` : <span className="text-fg-2">Not tried yet</span>}</p>}>
                <p className="mt-1">Goal: {goal}</p>
                <p className="text-fg-2">{topic.title}. {challengeLabels[kind]}. {difficultyLabels[topic.difficulty]}.</p>
              </Entry>
            )
          })}
        </ul>
      </section>
      <section aria-labelledby="assessments">
        <h2 id="assessments" className="text-3xl">Assessments</h2>
        <p className="mb-5 mt-1 text-fg-2">Predict results, identify patterns, find bugs and choose an approach.</p>
        <ul className="border-t-[3px] border-fg">
          {items.map(({ topic, questions }) => {
            const score = bestScore(evidence, topic.id)
            return (
              <Entry key={topic.id} topic={topic} title={`${topic.title} assessment`} href={`/patterns/${topic.slug}/assessment`}
                result={<p className={hidden}>{score === null ? <span className="text-fg-2">Not tried yet</span> : score >= rules.passScore ? <Status tone="success">Passed with {Math.round(score)}%</Status> : `Best score: ${Math.round(score)}%`}</p>}>
                <p className="mt-1">{questions} questions. You need {rules.passScore}% to pass.</p>
                <p className="text-fg-2">{difficultyLabels[topic.difficulty]}.</p>
              </Entry>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
