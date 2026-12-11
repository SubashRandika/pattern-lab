import { notFound } from 'next/navigation'
import { Badge } from '@/components/ui/display'
import { lessonFor, topics } from '@/content'
import { categoryLabels, classificationLabels, difficultyLabels } from '@/content/labels'
import { StartLink } from '@/features/explorer/start-link'

type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: topics.find((t) => t.slug === slug)?.title }
}

export default async function LessonIntro({ params }: Props) {
  const { slug } = await params
  const topic = topics.find((t) => t.slug === slug)
  if (!topic) notFound()
  const references = lessonFor(topic.id)?.references
  return (
    <div className="max-w-2xl">
      <p className="text-lg text-fg-2">{topic.summary}</p>
      <p className="mb-6 mt-4 flex flex-wrap gap-2"><Badge tone="violet">{categoryLabels[topic.category]}</Badge><Badge>{classificationLabels[topic.classification]}</Badge><Badge>{difficultyLabels[topic.difficulty]}</Badge><Badge>{topic.minutes} min</Badge></p>
      <StartLink slug={slug} />
      <h2 className="mb-2 mt-10 text-xl font-semibold">What you will learn</h2>
      <ul className="list-disc space-y-1 pl-5 text-fg-2">{topic.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
      <h2 className="mb-2 mt-8 text-xl font-semibold">Before you start</h2>
      <p className="text-fg-2">You should be comfortable with:</p>
      <ul className="list-disc space-y-1 pl-5 text-fg-2">{topic.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul>
      {references && <>
        <h2 className="mb-2 mt-8 text-xl font-semibold">Further reading</h2>
        <ul className="list-disc space-y-1 pl-5 text-fg-2">{references.map((r) => <li key={r.url}><a href={r.url} className="text-accent underline underline-offset-4">{r.title}</a></li>)}</ul>
      </>}
    </div>
  )
}
