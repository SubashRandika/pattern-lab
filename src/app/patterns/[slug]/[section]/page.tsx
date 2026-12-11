import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buttonClass } from '@/components/ui/button'
import { Card, CodeBlock, Note } from '@/components/ui/display'
import { topics } from '@/content'
import { ComponentTree } from '@/features/explorer/component-tree'
import { TrackSection } from '@/features/explorer/track-section'
import { Workspace } from '@/features/explorer/workspace'
import { findSection, sections } from '@/lib/sections'

type Props = { params: Promise<{ slug: string; section: string }> }
export const generateStaticParams = () => sections.map(({ id }) => ({ section: id }))
export async function generateMetadata({ params }: Props) {
  const { slug, section } = await params
  return { title: `${findSection(section)?.title}: ${topics.find((t) => t.slug === slug)?.title}` }
}

const sample = `<Tabs defaultValue="preview">
  <Tabs.List>
    <Tabs.Tab value="preview">Preview</Tabs.Tab>
    <Tabs.Tab value="code">Code</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="preview">…</Tabs.Panel>
</Tabs>`

/** One worked example of the workspace layout, until lessons are written in Phase 5. */
function Example() {
  return (
    <Workspace code={<CodeBlock title="tabs.tsx" code={sample} />}>
      <Card><ComponentTree /><p className="mt-4 text-sm text-fg-2">Solid outlines re-render when the selected tab changes. Dashed outlines do not.</p></Card>
    </Workspace>
  )
}

export default async function SectionPage({ params }: Props) {
  const { slug, section: sectionId } = await params
  const topic = topics.find((t) => t.slug === slug)
  const section = findSection(sectionId)
  if (!topic || !section) notFound()
  const index = sections.indexOf(section)
  const previous = sections[index - 1]
  const next = sections[index + 1]
  const hasExample = topic.id === 'compound-components' && section.id === 'visualize'

  return (
    <section aria-labelledby="section-title">
      <TrackSection lessonId={topic.id} slug={slug} section={section.id} />
      <p className="font-mono text-xs text-violet-text">Section {index + 1} of {sections.length}</p>
      <h2 id="section-title" className="mt-1 text-2xl font-semibold">{section.title}</h2>
      <p className="mb-6 mt-1 text-fg-2">{section.about}</p>
      {hasExample ? <Example /> : <Card className="max-w-2xl"><Note label="Coming soon">This section has not been written yet.</Note></Card>}
      <nav aria-label="Previous and next" className="mt-8 flex flex-wrap justify-between gap-3">
        <Link href={previous ? `/patterns/${slug}/${previous.id}` : `/patterns/${slug}`} className={buttonClass()}>{previous ? 'Previous' : 'About this lesson'}</Link>
        {next ? <Link href={`/patterns/${slug}/${next.id}`} className={buttonClass('primary')}>Next section</Link> : <Link href="/library" className={buttonClass('primary')}>Back to the library</Link>}
      </nav>
    </section>
  )
}
