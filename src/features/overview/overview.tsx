'use client'
import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { Card, PageHeader, Progress, Skeleton } from '@/components/ui/display'
import type { LearningPath, Topic } from '@/content/schema'
import { levelOf, recentActivity } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { position } from '@/features/explorer/position'
import { ActivityList } from '@/features/progress/activity-list'
import { PathTrack } from '@/features/progress/path-track'
import { learnerName } from '@/features/settings/learner-name'
import { useSetting } from '@/lib/local-setting'
import { nextStep } from './next-step'

export function Overview({ topics, path, lessons }: { topics: Topic[]; path: LearningPath; lessons: Topic[] }) {
  const { evidence, status } = useProgress()
  const name = useSetting(learnerName).trim()
  const next = nextStep(topics, useSetting(position))
  const loading = status === 'loading'
  const explored = topics.filter((t) => levelOf(evidence, t.id) !== 'Not Started').length
  const returning = next.kind === 'continue'

  return (
    <>
      <PageHeader title={name ? `Welcome${returning ? ' back' : ''}, ${name}` : 'See the pattern. Master the craft.'}>Pick a React pattern, watch how it works, then build it yourself.</PageHeader>
      <section aria-label="Next step" className="rounded-card border border-line bg-surface p-6 shadow-glow md:p-8">
        {loading ? (
          <div className="space-y-4"><span className="sr-only">Loading your progress</span><Skeleton className="h-4 w-32" /><Skeleton className="h-8 w-72 max-w-full" /><Skeleton className="h-4 w-96 max-w-full" /><Skeleton className="h-10 w-40" /></div>
        ) : (
          <div>
            <p className="font-mono text-xs text-violet-text">{returning ? 'Continue learning' : 'Start here'}</p>
            <h2 className="mt-2 text-3xl font-semibold">{next.topic.title}</h2>
            <p className="mb-6 mt-2 text-fg-2">{returning ? `You were on “${next.section.title}”.` : `${next.topic.summary} About ${next.topic.minutes} minutes.`}</p>
            <Link href={next.href} className={buttonClass('primary')}>{returning ? 'Continue' : 'Open the lesson'}</Link>
          </div>
        )}
      </section>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="md:p-7">
          <p className="font-mono text-xs text-violet-text">Learning path</p>
          <h2 className="mb-5 mt-1 text-xl font-semibold"><Link href={`/paths/${path.slug}`} className="underline-offset-4 hover:underline">{path.title}</Link></h2>
          <PathTrack lessons={lessons} />
        </Card>
        <div className="space-y-6">
          <Card><h2 className="mb-4 text-xl font-semibold">Your progress</h2>{loading ? <Skeleton className="h-9" /> : <Progress label="Patterns explored" value={explored} max={topics.length} />}<p className="mt-4"><Link href="/mastery" className="text-accent underline underline-offset-4">Open Mastery Tracker</Link></p></Card>
          <Card><h2 className="mb-2 text-xl font-semibold">Recent activity</h2>{loading ? <Skeleton className="h-9" /> : <ActivityList evidence={recentActivity(evidence, 5)} topics={topics} />}</Card>
        </div>
      </div>
    </>
  )
}
