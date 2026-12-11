'use client'
import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Badge, Card, Message, Progress, Skeleton } from '@/components/ui/display'
import { CodeBlock } from '@/components/ui/code-block'
import { Input } from '@/components/ui/input'
import { LessonNav } from '@/components/ui/lesson-nav'
import { Logo } from '@/components/ui/logo'
import { plainLines } from '@/lib/code'
import { Dialog, DialogClose, Popover, Select, Tabs, Tooltip } from '@/components/ui/overlays'

const colors = ['bg', 'surface', 'elevated', 'inset', 'border', 'control', 'text', 'text-2', 'text-3', 'accent', 'violet', 'success', 'warning', 'error']

function Group({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mb-10"><h2 className="mb-4 text-xl font-semibold">{title}</h2>{children}</section>
}

export function Showcase() {
  const [level, setLevel] = useState('all')
  return (
    <>
      <Group title="Logo"><div className="flex items-end gap-6"><Logo className="size-6" /><Logo /><Logo className="size-20" /></div></Group>
      <Group title="Color">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">{colors.map((c) => <li key={c}><div className="h-14 rounded-control border border-control" style={{ background: `var(--${c})` }} /><code className="font-mono text-xs text-fg-2">{c}</code></li>)}</ul>
      </Group>
      <Group title="Type">
        <p className="font-display text-4xl font-semibold">Space Grotesk display</p><p className="font-display text-xl font-semibold">Space Grotesk heading</p><p>Nunito body text, sized for long reading.</p><p className="font-mono text-sm text-fg-2">JetBrains Mono for code and metadata</p>
      </Group>
      <Group title="Buttons">
        <div className="flex flex-wrap gap-3"><Button variant="primary">Primary</Button><Button>Secondary</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Danger</Button><Button size="sm">Small</Button><Button disabled>Disabled</Button><Button variant="primary" loading>Loading</Button></div>
      </Group>
      <Group title="Forms">
        <div className="grid gap-4 md:grid-cols-2"><Input label="Name" hint="Shown on your overview." /><Input label="Name with error" error="Enter a name." /><Input label="Disabled" disabled /></div>
        <div className="mt-4 flex gap-3"><Select label="Level" value={level} onChange={setLevel} options={[{ value: 'all', label: 'All levels' }, { value: 'b', label: 'Beginner' }]} /><Select label="Disabled level" disabled value="all" onChange={setLevel} options={[{ value: 'all', label: 'Disabled' }]} /></div>
      </Group>
      <Group title="Overlays">
        <div className="flex flex-wrap gap-3">
          <Dialog title="Reset this example?" description="Your edits will be replaced by the original code." trigger={<Button>Open dialog</Button>}><div className="flex justify-end"><DialogClose asChild><Button variant="primary">Close</Button></DialogClose></div></Dialog>
          <Popover label="About this step" trigger={<Button>Open popover</Button>}><p>Context passes the value to every consumer.</p></Popover>
          <Tooltip label="Restart the animation"><Button>Hover or focus</Button></Tooltip>
        </div>
      </Group>
      <Group title="Tabs"><Tabs label="Example" items={[{ id: 'p', label: 'Preview', content: 'Preview content' }, { id: 'c', label: 'Code', content: 'Code content' }]} /></Group>
      <Group title="Status"><div className="mb-4 flex flex-wrap gap-2"><Badge>Neutral</Badge><Badge tone="accent">Accent</Badge><Badge tone="violet">Category</Badge><Badge tone="success">Passed</Badge><Badge tone="warning">Due</Badge><Badge tone="error">Failed</Badge><Badge tone="info">Info</Badge></div><Card><Progress label="Sections completed" value={4} max={9} /></Card></Group>
      <Group title="Lesson navigation"><Card className="max-w-xs"><LessonNav current="a" sections={[{ id: 'a', title: 'Discover the problem', href: '/patterns/compound-components/discover', done: true }, { id: 'b', title: 'Understand the concept', href: '/patterns/compound-components/concept', done: false }]} /></Card></Group>
      <Group title="Code"><CodeBlock title="example.tsx" code={plainLines('export function Hello() {\n  return <p>Hello</p>\n}')} /></Group>
      <Group title="Empty, error, success and loading"><div className="grid gap-4 md:grid-cols-2"><Message kind="empty" title="Nothing here yet">Finish a section to see it here.</Message><Message kind="error" title="Progress could not be saved">Your browser blocked storage.</Message><Message kind="success" title="Challenge passed">All five checks passed.</Message><Card className="space-y-3"><span className="sr-only">Loading</span><Skeleton className="h-6 w-1/2" /><Skeleton /><Skeleton className="h-4 w-3/4" /></Card></div></Group>
    </>
  )
}
