import Link from 'next/link'
import { Badge, Card, PageHeader } from '@/components/ui/display'
import { patterns } from '@/prototypes/data'

export const metadata = { title: 'Learning Paths' }
export default function Page() {
  return (
    <>
      <PageHeader title="Learning Paths">Lessons in an order that builds on itself.</PageHeader>
      <Card>
        <h2 className="text-xl font-semibold">Advanced React Patterns</h2>
        <p className="mb-6 mt-1 text-fg-2">Three ways to make components flexible, from sharing state to handing over control.</p>
        <ol className="space-y-5 border-l border-line pl-6">
          {patterns.map((p, i) => (
            <li key={p.slug}>
              <p className="font-mono text-xs text-violet-text">Lesson {i + 1}</p>
              <Link href={`/patterns/${p.slug}`} className="font-medium text-accent underline underline-offset-4">{p.title}</Link>
              <span className="ml-3"><Badge>{p.minutes} min</Badge></span>
            </li>
          ))}
        </ol>
      </Card>
    </>
  )
}
