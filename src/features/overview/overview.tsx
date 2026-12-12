'use client'
import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { Progress, Skeleton } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import type { LearningPath, Topic } from '@/content/schema'
import { levelOf, topLevel } from '@/engines/progress/level'
import { recentActivity } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { position } from '@/features/explorer/position'
import { achievements } from '@/features/progress/achievements'
import { ActivityList } from '@/features/progress/activity-list'
import type { Goals } from '@/features/progress/goals'
import { Cells, PatternCell } from '@/features/progress/pattern-cell'
import { RevisionList } from '@/features/progress/revision-note'
import { StreakWeek } from '@/features/progress/streak-week'
import { learnerName } from '@/features/settings/learner-name'
import { useSetting } from '@/lib/local-setting'
import type { Cast } from '@/lib/shapes'
import { nextStep } from './next-step'

type Props = { topics: Topic[]; paths: LearningPath[]; path: LearningPath; lessons: Topic[]; goals: Goals; casts: Record<string, Cast> }

/** The next step in words: what it is, and what the button says. */
function describe(next: ReturnType<typeof nextStep>): { text: string; action: string } {
  switch (next.kind) {
    case 'start': return { text: `Start here. About ${next.topic.minutes} minutes.`, action: 'Open the lesson' }
    case 'continue': return { text: `You were on “${next.section.title}”.`, action: 'Continue' }
    case 'next': return { text: `You have ${topLevel(next.finished) === 'Mastered' ? 'mastered' : 'finished'} ${next.finished.title}. This comes next, and takes about ${next.topic.minutes} minutes.`, action: 'Open the lesson' }
    case 'done': return { text: 'You have finished every lesson here. Come back when one is due for revision.', action: 'Open Mastery Tracker' }
  }
}

export function Overview({ topics, paths, path, lessons, goals, casts }: Props) {
  const { evidence, status } = useProgress()
  const name = useSetting(learnerName).trim()
  const next = nextStep(topics, useSetting(position), evidence)
  const { text, action } = describe(next)
  const loading = status === 'loading'
  const reached = topics.map((t) => levelOf(evidence, t))
  const awards = achievements(evidence, topics, paths)
  const earned = awards.filter((a) => a.day !== null).sort((a, b) => b.day!.localeCompare(a.day!))

  return (
    <>
      {/* Hidden, but holding its space, until the learner's own next lesson is known. */}
      <section aria-label="Next step" className={`linked grid items-end gap-x-14 gap-y-8 px-5 py-12 md:px-8 lg:grid-cols-[minmax(0,1fr)_18rem] ${loading ? 'invisible' : ''}`}>
        <h1 className="text-[clamp(2.1rem,4.7vw,4.5rem)] tracking-[-0.02em]"><Inline text={next.topic.pitch} cast={casts[next.topic.id]} /></h1>
        <div>
          {name && <p className="mb-3">Welcome{next.kind !== 'start' && ' back'}, {name}.</p>}
          <p className="font-display text-xl font-bold">{next.topic.title}</p>
          <p className="mb-5 text-fg-2">{text}</p>
          <Link href={next.href} className={buttonClass('primary')}>{action}</Link>
        </div>
      </section>
      <section aria-labelledby="path">
        <div className="flex flex-wrap items-baseline gap-x-4 border-t-[3px] border-fg px-5 py-4 md:px-8">
          <h2 id="path" className="text-2xl">Your learning path</h2>
          <Link href={`/paths/${path.slug}`} className="underline underline-offset-4 hover:no-underline">{path.title}</Link>
        </div>
        <Cells>{lessons.map((t) => <PatternCell key={t.id} topic={t} />)}</Cells>
      </section>
      <div className="grid gap-x-16 gap-y-10 px-5 py-10 md:grid-cols-2 md:px-8 xl:grid-cols-3">
        <section aria-labelledby="progress">
          <h2 id="progress" className="mb-4 text-2xl">Your progress</h2>
          {loading ? <Skeleton className="h-52" /> : (
            <div className="space-y-5">
              <StreakWeek evidence={evidence} />
              <Progress label="Patterns explored" value={reached.filter((level) => level !== 'Not Started').length} max={topics.length} />
              <Progress label="Patterns mastered" value={reached.filter((level) => level === 'Mastered').length} max={topics.filter((t) => topLevel(t) === 'Mastered').length} />
              <p>{earned.length} of {awards.length} achievements{earned[0] && <>. Latest: <strong>{earned[0].title}</strong></>}</p>
            </div>
          )}
          <p className="mt-4"><Link href="/mastery" className="underline underline-offset-4 hover:no-underline">Open Mastery Tracker</Link></p>
        </section>
        <section aria-labelledby="revise">
          <h2 id="revise" className="mb-2 text-2xl">Worth revising</h2>
          {loading ? <Skeleton className="h-52" /> : <RevisionList topics={topics} evidence={evidence} goals={goals} />}
        </section>
        <section aria-labelledby="recent">
          <h2 id="recent" className="mb-2 text-2xl">Recent activity</h2>
          {loading ? <Skeleton className="h-52" /> : <ActivityList evidence={recentActivity(evidence, 5)} topics={topics} />}
        </section>
      </div>
    </>
  )
}
