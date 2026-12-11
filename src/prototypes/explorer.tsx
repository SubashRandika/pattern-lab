'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CodeBlock } from '@/components/ui/display'
import { LessonNav } from '@/components/ui/lesson-nav'
import { Select } from '@/components/ui/overlays'
import { sections } from './data'
import { ComponentTree } from './tree'

const workspace = new Set([2, 3, 4, 8]) // sections that pair content with a second panel
const sample = `<Tabs defaultValue="preview">
  <Tabs.List>
    <Tabs.Tab value="preview">Preview</Tabs.Tab>
    <Tabs.Tab value="code">Code</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="preview">…</Tabs.Panel>
</Tabs>`

export function ExplorerPrototype() {
  const [index, setIndex] = useState(2)
  const split = workspace.has(index)
  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <div className="grid lg:hidden">
        <Select label="Lesson section" value={String(index)} onChange={(id) => setIndex(Number(id))} options={sections.map((title, i) => ({ value: String(i), label: `${i + 1}. ${title}` }))} />
      </div>
      <div className="hidden lg:sticky lg:top-8 lg:block lg:self-start">
        <LessonNav sections={sections.map((title, i) => ({ id: String(i), title, done: false }))} current={String(index)} onSelect={(id) => setIndex(Number(id))} />
      </div>
      <section aria-labelledby="section-title" className="min-w-0">
        <p className="font-mono text-xs text-violet-text">Section {index + 1} of {sections.length}</p>
        <h2 id="section-title" className="mb-4 mt-1 text-2xl font-semibold">{sections[index]}</h2>
        <div className={split ? 'grid gap-4 xl:grid-cols-2' : 'max-w-2xl'}>
          <Card>{index === 2 ? <><ComponentTree /><p className="mt-4 text-sm text-fg-2">Solid outlines re-render when the selected tab changes. Dashed outlines do not.</p></> : <p className="text-fg-2">{split ? 'Workspace layout: content on this side, code or preview on the other.' : 'Reading layout: one column at a comfortable line length.'}</p>}</Card>
          {split && <CodeBlock title="tabs.tsx" code={sample} />}
        </div>
        <div className="mt-6 flex justify-between">
          <Button disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</Button>
          <Button variant="primary" disabled={index === sections.length - 1} onClick={() => setIndex(index + 1)}>Next section</Button>
        </div>
      </section>
    </div>
  )
}
