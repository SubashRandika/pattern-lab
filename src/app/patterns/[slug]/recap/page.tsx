import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buttonClass } from '@/components/ui/button'
import { Inline } from '@/components/ui/inline'
import { castFor, lessonFor, topics } from '@/content'
import { Sample } from '@/features/lesson/blocks'
import { Row } from '@/features/lesson/row'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => topics.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: `Recap: ${topics.find((t) => t.slug === slug)?.title}` }
}

/** A lesson on one screen, for someone who learned it before. Reading it is not progress. */
export default async function RecapPage({ params }: Props) {
  const { slug } = await params
  const topic = topics.find((t) => t.slug === slug)
  const recap = topic && lessonFor(topic.id)?.recap
  if (!topic || !recap) notFound()
  const cast = castFor(topic.id)
  const list = (items: string[]) => <ul className="list-disc space-y-1 pl-5">{items.map((item) => <li key={item}><Inline text={item} cast={cast} /></li>)}</ul>
  return (
    <div className="linked">
      <Row tall code={<Sample fill topicId={topic.id} sample={recap.sample} />}>
        <h1 className="text-3xl">{topic.title}: the recap</h1>
        <p className="text-lg"><Inline text={recap.idea} cast={cast} /></p>
        <div className="grid gap-x-8 gap-y-4 text-base leading-6 sm:grid-cols-2">
          <section aria-labelledby="use"><h2 id="use" className="mb-1.5 text-xl">Use it when</h2>{list(recap.use)}</section>
          <section aria-labelledby="avoid"><h2 id="avoid" className="mb-1.5 text-xl">Leave it when</h2>{list(recap.avoid)}</section>
        </div>
        <section aria-labelledby="remember" className="text-base leading-6"><h2 id="remember" className="mb-1.5 text-xl">Remember</h2>{list(recap.remember)}</section>
        <div className="flex flex-wrap gap-3">
          <Link href={`/patterns/${slug}/assessment`} className={buttonClass('primary')}>Take the assessment</Link>
          <Link href={`/patterns/${slug}`} className={buttonClass()}>Open the lesson</Link>
        </div>
      </Row>
    </div>
  )
}
