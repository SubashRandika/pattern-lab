'use client'
import Link from 'next/link'
import { LayoutGrid, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge, Message } from '@/components/ui/display'
import { Input } from '@/components/ui/input'
import { LevelBadge } from '@/components/ui/level-badge'
import { Select } from '@/components/ui/overlays'
import { categoryLabels, classificationLabels, difficultyLabels } from '@/content/labels'
import type { Topic } from '@/content/schema'
import { levelOf, levels } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { useUrlSearch } from '@/lib/use-url-search'
import { applyFilters, noFilters, parseFilters, shortMinutes, toSearch, type Filters } from './filter'

/** Choices for a filter, limited to those at least one topic has, so none is a dead end. */
function choicesFor(all: string, labels: Record<string, string>, used: string[]) {
  return [{ value: 'all', label: all }, ...Object.entries(labels).filter(([value]) => used.includes(value)).map(([value, label]) => ({ value, label }))]
}

export function Library({ topics }: { topics: Topic[] }) {
  const [search, setSearch] = useUrlSearch()
  const { evidence, status } = useProgress()
  const filters = parseFilters(search)
  const change = (part: Partial<Filters>) => setSearch(toSearch({ ...filters, ...part }))
  const level = (id: string) => levelOf(evidence, id)
  const found = applyFilters(topics, filters, level)
  const isList = filters.view === 'list'
  const isFiltered = toSearch({ ...filters, sort: noFilters.sort, view: noFilters.view }) !== ''
  const clear = () => setSearch(toSearch({ ...noFilters, sort: filters.sort, view: filters.view }))

  const selects: { key: keyof Filters; label: string; options: { value: string; label: string }[] }[] = [
    { key: 'category', label: 'Category', options: choicesFor('All categories', categoryLabels, topics.map((t) => t.category)) },
    { key: 'difficulty', label: 'Difficulty', options: choicesFor('All levels', difficultyLabels, topics.map((t) => t.difficulty)) },
    { key: 'type', label: 'Topic type', options: choicesFor('All types', classificationLabels, topics.map((t) => t.classification)) },
    { key: 'time', label: 'Duration', options: [{ value: 'all', label: 'Any length' }, { value: 'short', label: `${shortMinutes} min or less` }, { value: 'long', label: `Over ${shortMinutes} min` }] },
    { key: 'status', label: 'Learning status', options: [{ value: 'all', label: 'Any status' }, ...levels.map((l) => ({ value: l, label: l }))] },
    { key: 'sort', label: 'Sort by', options: [{ value: 'default', label: 'Suggested order' }, { value: 'title', label: 'Name' }, { value: 'difficulty', label: 'Easiest first' }, { value: 'time', label: 'Shortest first' }] },
  ]

  return (
    <>
      <Input label="Search patterns" type="search" value={filters.q} onChange={(e) => change({ q: e.target.value })} />
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {selects.map((s) => <Select key={s.key} label={s.label} value={filters[s.key]} onChange={(value) => change({ [s.key]: value })} options={s.options} />)}
      </div>
      <div className="mb-4 mt-5 flex min-h-10 items-center gap-3">
        <p role="status" className="text-sm text-fg-2">{found.length} {found.length === 1 ? 'pattern' : 'patterns'}</p>
        {isFiltered && <Button size="sm" variant="ghost" onClick={clear}>Clear filters</Button>}
        <div role="group" aria-label="Layout" className="ml-auto flex">
          <Button variant="ghost" size="icon" aria-label="Grid" aria-pressed={!isList} className="aria-pressed:bg-accent-soft aria-pressed:text-accent" onClick={() => change({ view: 'grid' })}><LayoutGrid aria-hidden className="size-4" /></Button>
          <Button variant="ghost" size="icon" aria-label="List" aria-pressed={isList} className="aria-pressed:bg-accent-soft aria-pressed:text-accent" onClick={() => change({ view: 'list' })}><List aria-hidden className="size-4" /></Button>
        </div>
      </div>
      {found.length === 0 ? (
        <Message kind="empty" title="No patterns match">Try another word, or remove a filter.</Message>
      ) : (
        <ul className={isList ? 'space-y-3' : 'grid gap-4 md:grid-cols-2 xl:grid-cols-3'}>
          {found.map((t) => (
            <li key={t.id} className={`relative flex rounded-card border border-line bg-surface p-5 transition-colors focus-within:border-accent hover:border-accent ${isList ? 'flex-wrap items-center gap-x-6 gap-y-3' : 'flex-col'}`}>
              <div className={isList ? 'min-w-60 flex-1' : 'flex-1'}>
                <p className="font-mono text-xs text-violet-text">{categoryLabels[t.category]}</p>
                <h2 className="mt-1 text-xl font-semibold"><Link href={`/patterns/${t.slug}`} className="after:absolute after:inset-0 after:rounded-card">{t.title}</Link></h2>
                <p className="mt-1 text-fg-2">{t.summary}</p>
              </div>
              <p className={`flex flex-wrap gap-2 ${isList ? '' : 'mt-4'}`}><LevelBadge level={level(t.id)} loading={status === 'loading'} /><Badge>{difficultyLabels[t.difficulty]}</Badge><Badge>{t.minutes} min</Badge></p>
              {t.related.length > 0 && (
                <p className={`w-full text-sm text-fg-2 ${isList ? '' : 'mt-4 border-t border-line pt-3'}`}>
                  Related: {t.related.map((id, i) => {
                    const other = topics.find((x) => x.id === id)!
                    return <span key={id}>{i > 0 && ', '}<Link href={`/patterns/${other.slug}`} className="relative z-10 text-accent underline underline-offset-4">{other.title}</Link></span>
                  })}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
