'use client'
import Link from 'next/link'
import { LayoutGrid, List, Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Message } from '@/components/ui/display'
import { Popover } from '@/components/ui/popover'
import { Select } from '@/components/ui/select'
import { categoryLabels, classificationLabels, difficultyLabels } from '@/content/labels'
import type { Topic } from '@/content/schema'
import { levelOf, levels } from '@/engines/progress/level'
import { useProgress } from '@/engines/progress/use-progress'
import { Cells, PatternCell } from '@/features/progress/pattern-cell'
import { useUrlSearch } from '@/lib/use-url-search'
import { applyFilters, findGuides, noFilters, parseFilters, shortMinutes, toSearch, type Filters } from './filter'
import { GuideRow, type GuideCard } from './guide-cell'

type Option = { value: string; label: string }

/** Choices for a filter, limited to those at least one topic has, so none is a dead end. */
function choicesFor(all: string, labels: Record<string, string>, used: string[]): Option[] {
  return [{ value: 'all', label: all }, ...Object.entries(labels).filter(([value]) => used.includes(value)).map(([value, label]) => ({ value, label }))]
}

export function Library({ topics, guides }: { topics: Topic[]; guides: GuideCard[] }) {
  const [search, setSearch] = useUrlSearch()
  const { evidence } = useProgress()
  const filters = parseFilters(search)
  const change = (part: Partial<Record<keyof Filters, string>>) => setSearch(toSearch({ ...filters, ...part } as Filters))
  const found = applyFilters(topics, filters, (topic) => levelOf(evidence, topic))
  const foundGuides = findGuides(guides, topics, filters, (topic) => levelOf(evidence, topic))
  const isList = filters.view === 'list'
  const isFiltered = toSearch({ ...filters, sort: noFilters.sort, view: noFilters.view }) !== ''
  const clear = () => setSearch(toSearch({ ...noFilters, sort: filters.sort, view: filters.view }))

  const categories = choicesFor('All', categoryLabels, topics.map((t) => t.category))
  const more: { key: keyof Filters; label: string; options: Option[] }[] = [
    { key: 'difficulty', label: 'Difficulty', options: choicesFor('All levels', difficultyLabels, topics.map((t) => t.difficulty)) },
    { key: 'type', label: 'Topic type', options: choicesFor('All types', classificationLabels, topics.flatMap((t) => [t.classification, ...t.secondary])) },
    { key: 'time', label: 'Duration', options: [{ value: 'all', label: 'Any length' }, { value: 'short', label: `${shortMinutes} min or less` }, { value: 'long', label: `Over ${shortMinutes} min` }] },
    { key: 'status', label: 'Learning status', options: [{ value: 'all', label: 'Any status' }, ...levels.map((l) => ({ value: l, label: l }))] },
  ]
  const orders: Option[] = [{ value: 'default', label: 'Suggested order' }, { value: 'title', label: 'Name' }, { value: 'difficulty', label: 'Easiest first' }, { value: 'time', label: 'Shortest first' }]
  const inUse = more.filter(({ key }) => filters[key] !== noFilters[key]).length

  const cells = found.map((t) => (
    <PatternCell key={t.id} topic={t} row={isList}>
      {t.related.length > 0 && (
        <p className="text-fg-2">
          Related: {t.related.map((id, i) => {
            const other = topics.find((x) => x.id === id)!
            return <span key={id}>{i > 0 && ', '}<Link href={`/patterns/${other.slug}`} className="relative z-10 text-fg underline underline-offset-4 hover:no-underline">{other.title}</Link></span>
          })}
        </p>
      )}
    </PatternCell>
  ))

  return (
    <>
      <div className="px-5 py-10 md:px-8">
        <h1 className="mb-6 text-4xl md:text-5xl">Pattern Library</h1>
        <div className="flex flex-wrap gap-3">
          <div className="relative min-w-60 flex-1">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-3.5 size-4 text-fg-2" />
            <input type="search" aria-label="Search patterns" placeholder="Search by name or problem" value={filters.q} onChange={(e) => change({ q: e.target.value })}
              className="h-11 w-full rounded-full border-2 border-fg bg-bg pl-11 pr-4 placeholder:text-fg-2" />
          </div>
          <Popover label="Filters" align="end" trigger={<Button><SlidersHorizontal aria-hidden className="size-4" />Filters{inUse > 0 && ` (${inUse})`}</Button>}>
            <div className="grid gap-4">
              {more.map((f) => (
                <div key={f.key} className="grid gap-1.5">
                  <span aria-hidden className="font-bold">{f.label}</span>
                  <Select label={f.label} value={filters[f.key]} onChange={(value) => change({ [f.key]: value })} options={f.options} />
                </div>
              ))}
            </div>
          </Popover>
          <Select label="Sort by" value={filters.sort} onChange={(sort) => change({ sort })} options={orders} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-2">
          <div role="group" aria-label="Category" className="-ml-3 flex flex-wrap">
            {categories.map((c) => <Button key={c.value} variant="ghost" size="sm" className="h-auto min-h-8 max-w-full text-base" aria-pressed={filters.category === c.value} onClick={() => change({ category: c.value })}>{c.label}</Button>)}
          </div>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-3">
            {isFiltered && <Button size="sm" variant="ghost" onClick={clear}>Clear filters</Button>}
            <p role="status" className="text-fg-2">{found.length} {found.length === 1 ? 'pattern' : 'patterns'}</p>
            <div role="group" aria-label="Layout" className="flex">
              <Button variant="ghost" size="icon" aria-label="Grid" aria-pressed={!isList} onClick={() => change({ view: 'grid' })}><LayoutGrid aria-hidden className="size-4" /></Button>
              <Button variant="ghost" size="icon" aria-label="List" aria-pressed={isList} onClick={() => change({ view: 'list' })}><List aria-hidden className="size-4" /></Button>
            </div>
          </div>
        </div>
      </div>
      {found.length === 0 && <div className="px-5 md:px-8"><Message kind="empty" title="No patterns match">Try another word, or remove a filter.</Message></div>}
      {found.length > 0 && (isList ? <ul className="border-t-[3px] border-fg">{cells}</ul> : <Cells>{cells}</Cells>)}
      {foundGuides.length > 0 && (
        <section aria-labelledby="guides" className="pt-12">
          <div className="px-5 pb-5 md:px-8"><h2 id="guides" className="text-3xl">Comparison guides</h2><p className="mt-1 text-fg-2">Choose between approaches that solve similar problems.</p></div>
          <ul className="border-t-[3px] border-fg">{foundGuides.map((g) => <GuideRow key={g.id} guide={g} />)}</ul>
        </section>
      )}
    </>
  )
}
