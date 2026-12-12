'use client'
import Link from 'next/link'
import { CircleCheck, CircleDashed } from 'lucide-react'
import { Region, Skeleton } from '@/components/ui/display'
import { PatternFigure } from '@/components/ui/pattern-figure'
import type { LearningPath, Topic } from '@/content/schema'
import type { Evidence } from '@/engines/progress/evidence'
import { levelOf, levels, offeredLevels, topLevel } from '@/engines/progress/level'
import { bestScore, challengeStatus, recentActivity, sectionsDone } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { achievements, type Achievement } from '@/features/progress/achievements'
import { ActivityList } from '@/features/progress/activity-list'
import type { Goals } from '@/features/progress/goals'
import { NextLevel } from '@/features/progress/next-level'
import { noChallenge } from '@/features/progress/no-challenge'
import { RevisionNote } from '@/features/progress/revision-note'
import { StreakWeek } from '@/features/progress/streak-week'
import { describeDay } from '@/lib/day'

/** The results so far, in a sentence or three. */
function results(evidence: readonly Evidence[], topic: Topic): string {
  const score = bestScore(evidence, topic.id)
  const { passed, passedAlone, best } = challengeStatus(evidence, topic.id)
  return [
    `${sectionsDone(evidence, topic)} of ${topic.sections.length} sections done.`,
    score !== null && `Best score: ${Math.round(score)}%.`,
    best && (passed ? `Challenge solved${passedAlone ? '' : ' with help'}.` : `Challenge: ${best.passed} of ${best.total} checks pass.`),
  ].filter(Boolean).join(' ')
}

function Lesson({ topic, evidence, goals }: { topic: Topic; evidence: readonly Evidence[]; goals: Goals }) {
  const reached = levels.indexOf(levelOf(evidence, topic))
  return (
    <Region className="grid items-start gap-x-8 gap-y-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <PatternFigure marks={topic.figure} className="h-20 w-32" />
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl"><Link href={`/patterns/${topic.slug}`} className="underline-offset-4 hover:underline">{topic.title}</Link></h2>
          <ol aria-label={`${topic.title} levels`} className="my-3 grid grid-cols-3 gap-x-1 gap-y-3 md:grid-cols-6">
            {offeredLevels(topic).map((level, i) => (
              <li key={level} aria-current={i === reached ? 'step' : undefined}
                className={`meaningful border-t-10 pt-1.5 text-sm ${reached > 0 && i <= reached ? 'border-accent' : 'border-line'} ${i === reached ? 'font-extrabold' : 'text-fg-2'}`}>{level}</li>
            ))}
          </ol>
          {reached > 0 && <p className="text-fg-2">{results(evidence, topic)}</p>}
        </div>
        <NextLevel evidence={evidence} lesson={topic} />
        {topLevel(topic) !== 'Mastered' && reached < levels.indexOf(topLevel(topic)) && <p className="text-fg-2">{noChallenge}</p>}
        <RevisionNote topic={topic} evidence={evidence} goals={goals} />
      </div>
    </Region>
  )
}

function Achievements({ list }: { list: Achievement[] }) {
  return (
    <section aria-labelledby="achievements">
      <Region>
        <h2 id="achievements" className="text-2xl">Achievements</h2>
        <p className="mb-3 mt-1 text-fg-2">{list.filter((a) => a.day).length} of {list.length} earned</p>
        <ul className="grid gap-x-10 md:grid-cols-2">
          {list.map(({ id, title, how, day }) => (
            <li key={id} className="flex gap-3 border-t border-line py-3">
              {day ? <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-success" /> : <CircleDashed aria-hidden className="mt-0.5 size-5 shrink-0 text-fg-2" />}
              <div>
                <h3 className={`font-sans text-base ${day ? '' : 'text-fg-2'}`}>{title}</h3>
                <p className="text-fg-2">{how}</p>
                <p className={day ? '' : 'text-fg-2'}>{day ? <>Earned: <time dateTime={day}>{describeDay(day)}</time></> : 'Not earned yet'}</p>
              </div>
            </li>
          ))}
        </ul>
      </Region>
    </section>
  )
}

export function Mastery({ topics, paths, goals }: { topics: Topic[]; paths: LearningPath[]; goals: Goals }) {
  const { evidence, status } = useProgress()
  if (status === 'loading') return <div className="space-y-4"><span className="sr-only">Loading your progress</span>{topics.map((t) => <Skeleton key={t.id} className="h-36" />)}</div>
  return (
    <div className="grid items-start gap-x-16 xl:grid-cols-[minmax(0,5fr)_minmax(0,2fr)]">
      <div>
        {topics.map((t) => <Lesson key={t.id} topic={t} evidence={evidence} goals={goals} />)}
        <Achievements list={achievements(evidence, topics, paths)} />
      </div>
      <div>
        <section aria-labelledby="streak"><Region><h2 id="streak" className="mb-2 text-2xl">Learning streak</h2><StreakWeek evidence={evidence} /></Region></section>
        <section aria-labelledby="activity"><Region><h2 id="activity" className="mb-2 text-2xl">Activity</h2><ActivityList evidence={recentActivity(evidence, 10)} topics={topics} /></Region></section>
      </div>
    </div>
  )
}
