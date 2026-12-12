'use client'
import Link from 'next/link'
import { CircleCheck, CircleDashed } from 'lucide-react'
import type { Evidence } from '@/engines/progress/evidence'
import { levelOf, nextLevel, topLevel, type Need } from '@/engines/progress/level'
import { rules } from '@/engines/progress/rules'
import { useProgress } from '@/engines/progress/use-progress'
import type { LessonShape } from '@/lib/sections'

export type LessonRef = LessonShape & { slug: string }

/** Why a lesson stops before Mastered. */
export const noChallenge = 'Proficient is the highest level here. Mastered has to be proven in a coding challenge, and this lesson has none.'

/** A need in words, and the section where the learner can meet it. */
function describe(need: Need, hasChallenge: boolean): { text: string; section: string } {
  switch (need.kind) {
    case 'open': return { text: 'Open the lesson', section: '' }
    case 'sections': return { text: need.needed === need.total ? `Complete every section before the assessment (${need.completed} of ${need.total} done)` : `Complete ${need.needed} of the ${need.total} sections before the assessment (${need.completed} done)`, section: `/${need.next ?? ''}` }
    case 'practice': return { text: hasChallenge ? 'Take the assessment, or pass at least one check in the challenge' : 'Take the assessment', section: '/assessment' }
    case 'score': return { text: `Score ${rules.passScore}% or more in the assessment${need.best === null ? '' : ` (best so far: ${Math.round(need.best)}%)`}`, section: '/assessment' }
    case 'challenge': return { text: need.assisted ? 'Start the challenge again from the starter code on another day, and pass every check without the solution' : 'Pass every check of the challenge on your own', section: '/challenge' }
  }
}

/** What the learner still has to do to reach the next level of a lesson. */
export function NextLevel({ evidence, lesson }: { evidence: readonly Evidence[]; lesson: LessonRef }) {
  const next = nextLevel(evidence, lesson)
  if (!next) return <p>{topLevel(lesson) === 'Mastered' ? 'You have shown that you understand this pattern and can build it.' : `You have shown that you understand this. ${noChallenge}`}</p>
  return (
    <div>
      <p className="font-bold">To reach {next.level}:</p>
      <ul className="mt-1 space-y-1">
        {next.needs.map((need) => {
          const { text, section } = describe(need, topLevel(lesson) === 'Mastered')
          return (
            <li key={need.kind} className="flex gap-2">
              {need.done ? <CircleCheck role="img" aria-label="Done:" className="mt-1 size-4 shrink-0 text-success" /> : <CircleDashed role="img" aria-label="To do:" className="mt-1 size-4 shrink-0" />}
              {need.done ? <span className="text-fg-2">{text}</span> : <Link href={`/patterns/${lesson.slug}${section}`} className="underline underline-offset-4 hover:no-underline">{text}</Link>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** The learner's level in a lesson and what comes next. Shown after a result, which may have changed it. */
export function LevelNow({ lesson }: { lesson: LessonRef }) {
  const { evidence } = useProgress()
  return (
    <div className="space-y-2 border-t border-line pt-4">
      <p>Your level in this lesson: <strong>{levelOf(evidence, lesson)}</strong></p>
      <NextLevel evidence={evidence} lesson={lesson} />
    </div>
  )
}
