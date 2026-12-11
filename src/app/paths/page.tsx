import Link from 'next/link'
import { Badge, PageHeader } from '@/components/ui/display'
import { lessonsIn, paths } from '@/content'

export const metadata = { title: 'Learning Paths' }
export default function Page() {
  return (
    <>
      <PageHeader title="Learning Paths">Lessons in an order that builds on itself.</PageHeader>
      <ul className="grid gap-4 md:grid-cols-2">
        {paths.map((path) => (
          <li key={path.id} className="relative rounded-card border border-line bg-surface p-6 transition-colors focus-within:border-accent hover:border-accent">
            <h2 className="text-xl font-semibold"><Link href={`/paths/${path.slug}`} className="after:absolute after:inset-0 after:rounded-card">{path.title}</Link></h2>
            <p className="mb-4 mt-1 text-fg-2">{path.summary}</p>
            <p className="flex flex-wrap gap-2"><Badge>{path.lessons.length} lessons</Badge><Badge>{lessonsIn(path).reduce((sum, t) => sum + t.minutes, 0)} min</Badge></p>
          </li>
        ))}
      </ul>
    </>
  )
}
