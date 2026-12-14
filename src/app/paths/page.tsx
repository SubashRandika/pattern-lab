import Link from 'next/link'
import { Page, PageHeader } from '@/components/ui/display'
import { PatternFigure } from '@/components/ui/pattern-figure'
import { lessonsIn, paths } from '@/content'

export const metadata = { title: 'Learning Paths' }
export default function PathsPage() {
  return (
    <Page>
      <PageHeader title="Learning Paths">Lessons in an order that builds on itself.</PageHeader>
      <ul className="border-t-[3px] border-fg">
        {paths.map((path) => {
          const lessons = lessonsIn(path)
          return (
            <li key={path.id} className="group relative grid items-center gap-x-10 gap-y-5 border-b border-line py-8 lg:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)]">
              <div>
                <h2 className="text-3xl"><Link href={`/paths/${path.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{path.title}</Link></h2>
                <p className="mt-2 max-w-xl text-lg">{path.summary}</p>
                <p className="mt-2 text-fg-2">{lessons.length} lessons, {lessons.reduce((sum, t) => sum + t.minutes, 0)} minutes</p>
              </div>
              <div className="flex flex-wrap gap-6">{lessons.map((t) => <PatternFigure key={t.id} marks={t.figure} className="h-20 w-32" />)}</div>
            </li>
          )
        })}
      </ul>
    </Page>
  )
}
