import { Card, PageHeader } from '@/components/ui/display'
import { topics } from '@/content'
import { levels } from '@/prototypes/data'
import { PreviewNote } from '@/prototypes/preview-note'

export const metadata = { title: 'Mastery Tracker' }
export default function Page() {
  return (
    <>
      <PageHeader title="Mastery Tracker">What you have shown you can do, and what comes next.</PageHeader>
      <div className="space-y-4">
        {topics.map((p) => (
          <Card key={p.slug}>
            <h2 className="mb-4 text-lg font-semibold">{p.title}</h2>
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
              {levels.map((l, i) => <li key={l} aria-current={i === 0 ? 'step' : undefined} className={`rounded-control border px-3 py-2 text-sm ${i === 0 ? 'border-accent bg-accent-soft font-medium' : 'border-line text-fg-2'}`}>{l}</li>)}
            </ol>
          </Card>
        ))}
      </div>
      <div className="mt-8"><PreviewNote>Levels are connected in a later phase.</PreviewNote></div>
    </>
  )
}
