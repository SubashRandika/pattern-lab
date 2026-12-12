import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Region } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { castFor, guides, topics } from '@/content'
import { Decide } from '@/features/guide/decide'
import { BlockRows, Sample } from '@/features/lesson/blocks'
import { Row } from '@/features/lesson/row'
import { formatDay } from '@/lib/day'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return { title: guides.find((g) => g.slug === slug)?.title }
}

const link = 'underline underline-offset-4 hover:no-underline'

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) notFound()
  const cast = castFor(guide.id)
  return (
    <div className="linked divide-y-[3px] divide-fg">
      <BlockRows topicId={guide.id} blocks={guide.scenario} head={<><h1 className="text-4xl leading-tight md:text-5xl">{guide.title}</h1><p className="text-xl leading-8 text-fg-2">{guide.summary}</p><h2 className="pt-2 text-3xl">The decision</h2></>} />
      {guide.approaches.map((a) => {
        const lesson = topics.find((t) => t.id === a.lesson)
        return (
          <Row key={a.name} code={<Sample fill topicId={guide.id} sample={a.sample} marks={a.marks} />}>
            <h2 className="text-3xl">{a.name}</h2>
            <p><Inline text={a.solves} cast={cast} /></p>
            <h3 className="text-xl">Where it stops working well</h3>
            <ul className="list-disc space-y-2.5 pl-5">{a.limits.map((limit) => <li key={limit}><Inline text={limit} cast={cast} /></li>)}</ul>
            {lesson && <p>Learn it in <Link href={`/patterns/${lesson.slug}`} className={link}>{lesson.title}</Link>.</p>}
          </Row>
        )
      })}
      <section aria-labelledby="differences" className="px-5 py-8 md:px-8">
        <h2 id="differences" className="mb-5 text-3xl">The differences that matter</h2>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby="differences">
          <table className="w-full min-w-[40rem] table-fixed text-left">
            <thead className="border-b-[3px] border-fg font-display text-lg"><tr><td className="w-1/5" />{guide.approaches.map((a) => <th key={a.name} scope="col" className="py-2 pr-6">{a.name}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">
              {guide.differences.map((d) => <tr key={d.about}><th scope="row" className="py-3 pr-6 align-top">{d.about}</th>{d.values.map((value, i) => <td key={i} className="py-3 pr-6 align-top"><Inline text={value} cast={cast} /></td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="decide" className="px-5 py-8 md:px-8">
        <h2 id="decide" className="mb-2 text-3xl">Choose for your own component</h2>
        <p className="mb-6 text-fg-2">Think of one you are working on, and answer for that.</p>
        <Decide questions={guide.decide} cast={cast} />
      </section>
      <BlockRows topicId={guide.id} blocks={guide.recommendation} head={<h2 className="text-3xl">What we would do</h2>} />
      <div className="grid gap-x-12 px-5 md:grid-cols-2 md:px-8">
        <Region className="border-t-0"><h2 className="mb-3 text-2xl">When we would choose differently</h2><ul className="list-disc space-y-2 pl-5">{guide.unless.map((u) => <li key={u}><Inline text={u} cast={cast} /></li>)}</ul></Region>
        <Region className="border-t-0">
          <h2 className="mb-3 text-2xl">Further reading</h2>
          <ul className="list-disc space-y-1.5 pl-5">{guide.references.map((r) => <li key={r.url}><a href={r.url} className={link}>{r.title}</a></li>)}</ul>
          <p className="mt-4 text-fg-2">Last checked for accuracy on {formatDay(guide.reviewed)}. <Link href="/library" className={link}>Back to the library</Link></p>
        </Region>
      </div>
    </div>
  )
}
