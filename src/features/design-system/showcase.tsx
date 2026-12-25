'use client'
import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/ui/code-block'
import { Message, Pips, Progress, Region, Skeleton, Status } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { Input } from '@/components/ui/input'
import { LessonNav } from '@/components/ui/lesson-nav'
import { Level } from '@/components/ui/level'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Logo } from '@/components/ui/logo'
import { Dialog, DialogClose } from '@/components/ui/dialog'
import { Popover } from '@/components/ui/popover'
import { Select } from '@/components/ui/select'
import { Tabs } from '@/components/ui/tabs'
import { Tooltip } from '@/components/ui/tooltip'
import { ShapeName } from '@/components/ui/shape'
import type { CodeLine } from '@/lib/code'
import { shapes, type Shape } from '@/lib/shapes'

const colors = ['bg', 'surface', 'border', 'control', 'text', 'text-2', 'text-3', 'success', 'warning', 'error']
const uses: Record<Shape, string> = {
  square: 'The part that owns the behaviour', circle: 'The main part the caller supplies', triangle: 'The second part',
  bar: 'A supporting part', ring: 'A shared or stored value', frame: 'The caller',
}
const keyword = 'var(--code-token-keyword)'
const example: CodeLine[] = [
  [{ text: 'export function ', color: keyword }, { text: 'Hello', shape: 'square', declares: true }, { text: '() {' }],
  [{ text: '  return ', color: keyword }, { text: '<p>Hello</p>' }],
  [{ text: '}' }],
]

function Group({ title, children }: { title: string; children: ReactNode }) {
  return <section><Region><h2 className="mb-5 text-2xl">{title}</h2>{children}</Region></section>
}

export function Showcase() {
  const [level, setLevel] = useState('all')
  return (
    <>
      <Group title="Logo"><div className="flex items-end gap-6"><Logo className="size-5" /><Logo /><Logo className="size-20" /></div></Group>
      <Group title="Shapes">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shapes.map((s) => <li key={s}><p className="text-2xl"><ShapeName shape={s}>{s}</ShapeName></p><p className="text-fg-2">{uses[s]}</p></li>)}</ul>
        <p className="mt-6 text-lg">In a sentence: <Inline text="`Hello` is a part of this lesson, and `other` is ordinary code." cast={{ square: ['Hello'] }} /></p>
      </Group>
      <Group title="Colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">{colors.map((c) => <li key={c}><div className="h-14 border border-control" style={{ background: `var(--${c})` }} /><code className="text-sm text-fg-2">{c}</code></li>)}</ul>
      </Group>
      <Group title="Type">
        <p className="font-display text-5xl font-bold">Gabarito display</p><p className="mt-2 font-display text-2xl font-bold">Gabarito heading</p><p className="mt-2">Nunito body text, sized for long reading.</p><p className="mt-2 font-mono text-[13px]">JetBrains Mono for code</p>
      </Group>
      <Group title="Buttons">
        <div className="flex flex-wrap gap-3"><Button variant="primary">Primary</Button><Button>Secondary</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Danger</Button><Button size="sm">Small</Button><Button disabled>Disabled</Button><Button variant="primary" loading>Loading</Button></div>
      </Group>
      <Group title="Forms">
        <div className="grid gap-4 md:grid-cols-2"><Input label="Name" hint="Shown on your overview." /><Input label="Name with error" error="Enter a name." /><Input label="Disabled" disabled /></div>
        <div className="mt-4 flex flex-wrap gap-3"><Select label="Level" value={level} onChange={setLevel} options={[{ value: 'all', label: 'All levels' }, { value: 'b', label: 'Beginner' }]} /><Select label="Disabled level" disabled value="all" onChange={setLevel} options={[{ value: 'all', label: 'Disabled' }]} /></div>
      </Group>
      <Group title="Overlays">
        <div className="flex flex-wrap gap-3">
          <Dialog title="Reset this example?" description="Your edits will be replaced by the original code." trigger={<Button>Open dialog</Button>}><div className="flex justify-end"><DialogClose asChild><Button variant="primary">Close</Button></DialogClose></div></Dialog>
          <Popover label="About this step" trigger={<Button>Open popover</Button>}><p>Context passes the value to every consumer.</p></Popover>
          <Tooltip label="Restart the animation"><Button>Hover or focus</Button></Tooltip>
        </div>
      </Group>
      <Group title="Tabs"><Tabs label="Example" items={[{ id: 'p', label: 'Preview', content: <p className="pt-4">Preview content</p> }, { id: 'c', label: 'Code', content: <p className="pt-4">Code content</p> }]} /></Group>
      <Group title="Status and progress">
        <div className="mb-6 flex flex-wrap gap-6"><Status tone="success">Passed</Status><Status tone="warning">Due</Status><Status tone="warning">Legacy</Status><Status tone="error">Failed</Status><Status tone="info">Info</Status><Level level="Not Started" /><Level level="Exploring" /></div>
        <div className="max-w-md space-y-6"><Progress label="Sections completed" value={4} max={9} /><Pips done={4} total={9} label="sections done" /></div>
      </Group>
      <Group title="Lesson navigation"><div className="max-w-sm"><LessonNav current="a" sections={[{ id: 'a', title: 'Discover the problem', href: '/patterns/compound-components/discover', done: true }, { id: 'b', title: 'Understand the concept', href: '/patterns/compound-components/concept', done: false }]} /></div></Group>
      <Group title="Code"><CodeBlock title="example.tsx" code={example} marks={[[2, 2]]} /></Group>
      <Group title="An area that scrolls"><ScrollArea label="Example of an area that scrolls" className="h-24 max-w-sm overflow-y-auto"><p>While there is more to see than fits, the keyboard can reach this area and scroll it with the arrow keys. In a larger area, the same words would need no scrolling, and the Tab key would go past them. Nobody has to stop at a place where there is nothing to do.</p></ScrollArea></Group>
      <Group title="Empty, error, success and loading">
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          <Message kind="empty" title="Nothing here yet">Finish a section to see it here.</Message>
          <Message kind="error" title="Progress could not be saved">Your browser blocked storage.</Message>
          <Message kind="success" title="Challenge passed">All five checks passed.</Message>
          <div className="space-y-3 py-10"><span className="sr-only">Loading</span><Skeleton className="h-6 w-1/2" /><Skeleton /><Skeleton className="h-4 w-3/4" /></div>
        </div>
      </Group>
    </>
  )
}
