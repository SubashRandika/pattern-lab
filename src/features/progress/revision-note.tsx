import Link from 'next/link'
import { Status } from '@/components/ui/display'
import type { Topic } from '@/content/schema'
import type { Evidence } from '@/engines/progress/evidence'
import { missedQuestions, revision } from '@/engines/progress/study'
import { describeDay, today } from '@/lib/day'
import { weakAreas, type Goals } from './goals'

type Props = { topic: Topic; evidence: readonly Evidence[]; goals: Goals }

/** When to come back to a lesson, and what went wrong last time. Draws nothing before the learner has practised it. */
export function RevisionNote({ topic, evidence, goals }: Props) {
  const plan = revision(evidence, topic.id)
  if (!plan) return null
  const weak = weakAreas(missedQuestions(evidence, topic.id), goals[topic.id])
  return (
    <div className="space-y-2">
      <p>
        {plan.due <= today()
          ? <><Status tone="warning">Revision due</Status> <Link href={`/patterns/${topic.slug}/recap`} className="ml-1 underline underline-offset-4 hover:no-underline">Read the recap, then take the assessment</Link></>
          : <span className="text-fg-2">Next revision: {describeDay(plan.due)}</span>}
      </p>
      {weak.length > 0 && <div><p>You missed questions about:</p><ul className="list-disc space-y-1 pl-5">{weak.map((goal) => <li key={goal}>{goal}</li>)}</ul></div>}
    </div>
  )
}

/** Lessons that need another look: revision is due, or the latest assessment had mistakes. Most urgent first. */
export function RevisionList({ topics, evidence, goals }: Omit<Props, 'topic'> & { topics: readonly Topic[] }) {
  const items = topics.flatMap((topic) => {
    const plan = revision(evidence, topic.id)
    const isWeak = weakAreas(missedQuestions(evidence, topic.id), goals[topic.id]).length > 0
    return plan && (plan.due <= today() || isWeak) ? [{ topic, due: plan.due }] : []
  }).sort((a, b) => a.due.localeCompare(b.due))
  if (items.length === 0) return <p className="text-fg-2">Nothing needs revising. A lesson appears here when you miss a question, or some time after you practise it.</p>
  return (
    <ul className="divide-y divide-line">
      {items.map(({ topic }) => (
        <li key={topic.id} className="space-y-1 py-3">
          <h3 className="text-lg"><Link href={`/patterns/${topic.slug}`} className="underline-offset-4 hover:underline">{topic.title}</Link></h3>
          <RevisionNote topic={topic} evidence={evidence} goals={goals} />
        </li>
      ))}
    </ul>
  )
}
