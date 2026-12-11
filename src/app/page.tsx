import Link from 'next/link'
import { buttonClass } from '@/components/ui/button'
import { Card, PageHeader, Progress } from '@/components/ui/display'
import { patterns } from '@/prototypes/data'
import { PreviewNote } from '@/prototypes/preview-note'
import { ComponentTree } from '@/prototypes/tree'

export default function OverviewPage() {
  return (
    <>
      <PageHeader title="See the pattern. Master the craft.">Pick a React pattern, watch how it works, then build it yourself.</PageHeader>
      <section className="grid items-center gap-8 rounded-card border border-line bg-surface p-6 shadow-glow md:grid-cols-2 md:p-8">
        <div>
          <p className="font-mono text-xs text-violet-text">Start here</p>
          <h2 className="mt-2 text-2xl font-semibold">Compound Components</h2>
          <p className="mb-6 mt-2 text-fg-2">Let related components share state without passing it through props. About 45 minutes.</p>
          <Link href="/patterns/compound-components" className={buttonClass('primary')}>Open the lesson</Link>
        </div>
        <ComponentTree />
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-[2fr_1fr]">
        <Card><h2 className="mb-4 text-lg font-semibold">Mastery</h2><div className="space-y-4">{patterns.map((p) => <Progress key={p.slug} label={p.title} value={0} max={5} />)}</div></Card>
        <Card><h2 className="mb-2 text-lg font-semibold">Recent activity</h2><p className="text-fg-2">Nothing yet. What you finish will appear here.</p></Card>
      </section>
      <div className="mt-8"><PreviewNote>Progress is connected in a later phase.</PreviewNote></div>
    </>
  )
}
