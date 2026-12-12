import type { ReactNode } from 'react'
import Link from 'next/link'
import { Region } from '@/components/ui/display'
import { guidesAbout, lessonsIn, paths, topics } from '@/content'
import type { Topic } from '@/content/schema'

const link = 'underline underline-offset-4 hover:no-underline'

function Group({ title, children }: { title: string; children: ReactNode }) {
  return <div><h3 className="mb-2 text-xl">{title}</h3><ul className="space-y-2">{children}</ul></div>
}
const Choice = ({ href, title, about }: { href: string; title: string; about: string }) => <li><Link href={href} className={link}>{title}</Link><p className="text-fg-2">{about}</p></li>

/** The lesson after this one in each path that has both. */
const following = (topic: Topic) => paths.flatMap((path) => {
  const lessons = lessonsIn(path)
  const index = lessons.findIndex((t) => t.id === topic.id)
  const next = index < 0 ? undefined : lessons[index + 1]
  return next ? [{ path, next }] : []
})

/** Where to go after the last section. It is not a section itself, and records nothing. */
export function WhatsNext({ topic }: { topic: Topic }) {
  const steps = following(topic)
  const guides = guidesAbout(topic.id)
  const related = topics.filter((t) => topic.related.includes(t.id) && !steps.some(({ next }) => next.id === t.id))
  return (
    <section aria-labelledby="whats-next" className="px-5 md:px-8">
      <Region>
        <h2 id="whats-next" className="mb-5 text-3xl">Where to go next</h2>
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {steps.map(({ path, next }) => <Group key={path.id} title={`Next in ${path.title}`}><Choice href={`/patterns/${next.slug}`} title={next.title} about={next.summary} /></Group>)}
          {related.length > 0 && <Group title="Related lessons">{related.map((t) => <Choice key={t.id} href={`/patterns/${t.slug}`} title={t.title} about={t.summary} />)}</Group>}
          {guides.length > 0 && <Group title="Compare approaches">{guides.map((g) => <Choice key={g.id} href={`/guides/${g.slug}`} title={g.title} about={g.summary} />)}</Group>}
          <Group title="More"><Choice href="/library" title="Pattern Library" about="Every lesson and comparison guide." /></Group>
        </div>
      </Region>
    </section>
  )
}
