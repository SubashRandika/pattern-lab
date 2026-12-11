import Link from 'next/link'
import { Badge, Card, PageHeader } from '@/components/ui/display'
import { paths, topics } from '@/content'

export const metadata = { title: 'Learning Paths' }
export default function Page() {
  return (
    <>
      <PageHeader title="Learning Paths">Lessons in an order that builds on itself.</PageHeader>
      <div className="space-y-4">
        {paths.map((path) => (
          <Card key={path.id}>
            <h2 className="text-xl font-semibold">{path.title}</h2>
            <p className="mb-6 mt-1 text-fg-2">{path.summary}</p>
            <ol className="space-y-5 border-l border-line pl-6">
              {path.lessons.map((id, i) => {
                const topic = topics.find((t) => t.id === id)!
                return (
                  <li key={id}>
                    <p className="font-mono text-xs text-violet-text">Lesson {i + 1}</p>
                    <Link href={`/patterns/${topic.slug}`} className="font-medium text-accent underline underline-offset-4">{topic.title}</Link>
                    <span className="ml-3"><Badge>{topic.minutes} min</Badge></span>
                  </li>
                )
              })}
            </ol>
          </Card>
        ))}
      </div>
    </>
  )
}
