import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Page, Region } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { PatternFigure } from '@/components/ui/pattern-figure'
import { castFor, guidesAbout, lessonFor, topics } from '@/content'
import { categoryLabels, classificationLabels, difficultyLabels, sourceLabels, standingLabels } from '@/content/labels'
import { SectionMenu } from '@/features/explorer/lesson-head'
import { StartLink } from '@/features/explorer/start-link'
import { noChallenge } from '@/features/progress/no-challenge'
import { allSections } from '@/lib/sections'
import { formatDay } from '@/lib/day'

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
  const isShort = topic.sections.length < allSections.length
  const guides = guidesAbout(topic.id)
  const related = topics.filter((t) => topic.related.includes(t.id))
  return (
    <Page>
      <div className="grid items-center gap-10 pb-12 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0">
          <h1 className="text-5xl md:text-6xl">{topic.title}</h1>
          <p className="mt-5 max-w-2xl text-2xl leading-9"><Inline text={topic.pitch} cast={castFor(topic.id)} /></p>
          <p className="mt-4 text-fg-2">{categoryLabels[topic.category]}. {classificationLabels[topic.classification]}{topic.secondary.length > 0 && `, also ${topic.secondary.map((c) => classificationLabels[c].toLowerCase()).join(' and ')}`}. {difficultyLabels[topic.difficulty]}, {topic.minutes} minutes.</p>
          {isShort && <p className="mt-1 text-fg-2">A short lesson with {topic.sections.length} sections.{!topic.sections.includes('challenge') && ` ${noChallenge}`}</p>}
          <div className="mt-8 flex flex-wrap gap-3"><StartLink slug={slug} sections={topic.sections} /><SectionMenu lesson={{ id: topic.id, slug, title: topic.title, sections: topic.sections }} /></div>
          <p className="mt-4">Learned this before? <Link href={`/patterns/${slug}/recap`} className={link}>Read the recap</Link></p>
        </div>
        <PatternFigure marks={topic.figure} className="max-h-72 w-full" />
      </div>
      <div className="grid gap-x-12 md:grid-cols-2">
        <Region><h2 className="mb-3 text-2xl">What you will learn</h2><ul className={list}>{topic.objectives.map((o) => <li key={o}>{o}</li>)}</ul></Region>
        <Region><h2 className="mb-3 text-2xl">Before you start</h2><p className="mb-1.5">You should be comfortable with:</p><ul className={list}>{topic.prerequisites.map((p) => <li key={p}>{p}</li>)}</ul></Region>
        <Region><h2 className="mb-3 text-2xl">About this topic</h2><ul className={list}><li>{standingLabels[topic.standing]}</li><li>Comes from {sourceLabels[topic.source.from]}{topic.source.since && `, since version ${topic.source.since}`}</li><li>Last checked for accuracy on {formatDay(topic.reviewed)}</li></ul></Region>
        {related.length > 0 && <Region><h2 className="mb-3 text-2xl">Related patterns</h2><ul className={list}>{related.map((r) => <li key={r.id}><Link href={`/patterns/${r.slug}`} className={link}>{r.title}</Link></li>)}</ul></Region>}
        {guides.length > 0 && <Region><h2 className="mb-3 text-2xl">Compare approaches</h2><ul className={list}>{guides.map((g) => <li key={g.id}><Link href={`/guides/${g.slug}`} className={link}>{g.title}</Link></li>)}</ul></Region>}
        {references && <Region><h2 className="mb-3 text-2xl">Further reading</h2><ul className={list}>{references.map((r) => <li key={r.url}><a href={r.url} className={link}>{r.title}</a></li>)}</ul></Region>}
      </div>
    </Page>
  )
}
