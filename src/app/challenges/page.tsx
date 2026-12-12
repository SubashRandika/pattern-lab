import { Page, PageHeader } from '@/components/ui/display'
import { lessonFor, topics } from '@/content'
import { Arena, type ArenaItem } from '@/features/challenge/arena'

export const metadata = { title: 'Challenge Arena' }

const items: ArenaItem[] = topics.flatMap((topic) => {
  const lesson = lessonFor(topic.id)
  if (!lesson) return []
  const { title, kind, objective } = lesson.challenge
  return [{ topic, title, kind, goal: topic.objectives[objective]!, questions: lesson.assessment.length }]
})

export default function ChallengesPage() {
  return <Page><PageHeader title="Challenge Arena">Show what you know, and what you can build.</PageHeader><Arena items={items} /></Page>
}
