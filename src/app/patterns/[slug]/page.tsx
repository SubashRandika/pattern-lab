import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Page, Region } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { PatternFigure } from '@/components/ui/pattern-figure'
import { castFor, lessonFor, topics } from '@/content'
import { categoryLabels, classificationLabels, difficultyLabels } from '@/content/labels'
import { SectionMenu } from '@/features/explorer/lesson-head'
import { StartLink } from '@/features/explorer/start-link'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => topics.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: topics.find((t) => t.slug === slug)?.title }
}

const list = 'list-disc space-y-1.5 pl-5'
const link = 'underline underline-offset-4 hover:no-underline'

export default async function LessonIntro({ params }: Props) {
  const { slug } = await params
  const topic = topics.find((t) => t.slug === slug)
  if (!topic) notFound()
  const references = lessonFor(topic.id)?.references
  const related = topics.filter((t) => topic.related.includes(t.id))
  return (
    <Page>
      <div className="grid items-center gap-10 pb-12 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0">
          <h1 className="text-5xl md:text-6xl">{topic.title}</h1>
          <p className="mt-5 max-w-2xl text-2xl leading-9"><Inline text={topic.pitch} cast={castFor(topic.id)} /></p>
          <p className="mt-4 text-fg-2">{categoryLabels[topic.category]}. {classificationLabels[topic.classification]}. {difficultyLabels[topic.difficulty]}, {topic.minutes} minutes.</p>
          <div className="mt-8 flex flex-wrap gap-3"><StartLink slug={slug} /><SectionMenu lesson={{ id: topic.id, slug, title: topic.title }} /></div>
        </div>
        <PatternFigure marks={topic.figure} className="max-h-72 w-full" />
      </div>
      <div className="grid gap-x-12 md:grid-cols-2">
        <Region><h2 className="mb-3 text-2xl">What you will learn</h2><ul className={list}>{topic.objectives.map((o) => <li key={o}>{o}</li>)}</ul></Region>
        <Region><h2 className="mb-3 text-2xl">Before you start</h2><p className="mb-1.5">You should be comfortable with:</p><ul className={list}>{topic.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul></Region>
        {related.length > 0 && <Region><h2 className="mb-3 text-2xl">Related patterns</h2><ul className={list}>{related.map((r) => <li key={r.id}><Link href={`/patterns/${r.slug}`} className={link}>{r.title}</Link></li>)}</ul></Region>}
        {references && <Region><h2 className="mb-3 text-2xl">Further reading</h2><ul className={list}>{references.map((r) => <li key={r.url}><a href={r.url} className={link}>{r.title}</a></li>)}</ul></Region>}
      </div>
    </Page>
  )
}
