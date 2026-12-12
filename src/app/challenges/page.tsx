import { Page, PageHeader } from '@/components/ui/display'
import { lessonFor, topics } from '@/content'
import { Arena, type ArenaItem } from '@/features/challenge/arena'

export const metadata = { title: 'Challenge Arena' }

const items: ArenaItem[] = topics.flatMap((topic) => {
  const lesson = lessonFor(topic.id)
  if (!lesson) return []
  const { challenge, assessment } = lesson
  return [{ topic, questions: assessment.length, challenge: challenge && { title: challenge.title, kind: challenge.kind, goal: topic.objectives[challenge.objective]! } }]
})

export default function ChallengesPage() {
  return <Page><PageHeader title="Challenge Arena">Show what you know, and what you can build.</PageHeader><Arena items={items} /></Page>
}
