'use client'
import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { Progress, Skeleton } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import type { LearningPath, Topic } from '@/content/schema'
import { levelOf, recentActivity } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { position } from '@/features/explorer/position'
import { ActivityList } from '@/features/progress/activity-list'
import { Cells, PatternCell } from '@/features/progress/pattern-cell'
import { learnerName } from '@/features/settings/learner-name'
import { useSetting } from '@/lib/local-setting'
import type { Cast } from '@/lib/shapes'
import { nextStep } from './next-step'

type Props = { topics: Topic[]; path: LearningPath; lessons: Topic[]; casts: Record<string, Cast> }

export function Overview({ topics, path, lessons, casts }: Props) {
  const { evidence, status } = useProgress()
  const name = useSetting(learnerName).trim()
  const next = nextStep(topics, useSetting(position))
  const loading = status === 'loading'
  const explored = topics.filter((t) => levelOf(evidence, t.id) !== 'Not Started').length
  const returning = next.kind === 'continue'

  return (
    <>
      {/* Hidden, but holding its space, until the learner's own next lesson is known. */}
      <section aria-label="Next step" className={`linked grid items-end gap-x-14 gap-y-8 px-5 py-12 md:px-8 lg:grid-cols-[minmax(0,1fr)_18rem] ${loading ? 'invisible' : ''}`}>
        <h1 className="text-[clamp(2.1rem,4.7vw,4.5rem)] tracking-[-0.02em]"><Inline text={next.topic.pitch} cast={casts[next.topic.id]} /></h1>
        <div>
          {name && <p className="mb-3">Welcome{returning && ' back'}, {name}.</p>}
          <p className="font-display text-xl font-bold">{next.topic.title}</p>
          <p className="mb-5 text-fg-2">{returning ? `You were on “${next.section.title}”.` : `Start here. About ${next.topic.minutes} minutes.`}</p>
          <Link href={next.href} className={buttonClass('primary')}>{returning ? 'Continue' : 'Open the lesson'}</Link>
        </div>
      </section>
      <section aria-labelledby="path">
        <div className="flex flex-wrap items-baseline gap-x-4 border-t-[3px] border-fg px-5 py-4 md:px-8">
          <h2 id="path" className="text-2xl">Your learning path</h2>
          <Link href={`/paths/${path.slug}`} className="underline underline-offset-4 hover:no-underline">{path.title}</Link>
        </div>
        <Cells>{lessons.map((t) => <PatternCell key={t.id} topic={t} />)}</Cells>
      </section>
      <div className="grid gap-x-16 gap-y-10 px-5 py-10 md:px-8 lg:grid-cols-[1fr_2fr]">
        <section>
          <h2 className="mb-4 text-2xl">Your progress</h2>
          {loading ? <Skeleton className="h-9" /> : <Progress label="Patterns explored" value={explored} max={topics.length} />}
          <p className="mt-4"><Link href="/mastery" className="underline underline-offset-4 hover:no-underline">Open Mastery Tracker</Link></p>
        </section>
        <section>
          <h2 className="mb-2 text-2xl">Recent activity</h2>
          {loading ? <Skeleton className="h-9" /> : <ActivityList evidence={recentActivity(evidence, 5)} topics={topics} />}
        </section>
      </div>
    </>
  )
}
