'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge, Message } from '@/components/ui/display'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/overlays'
import { categoryLabels, difficultyLabels } from '@/content/labels'
import type { Topic } from '@/content/schema'

export function LibraryPrototype({ topics }: { topics: Topic[] }) {
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState('all')
  const found = topics.filter((p) => (difficulty === 'all' || p.difficulty === difficulty) && [p.title, p.summary, categoryLabels[p.category], ...p.aliases].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-3">
        <Input label="Search patterns" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-56 flex-1" />
        <Select label="Difficulty" value={difficulty} onChange={setDifficulty} options={[{ value: 'all', label: 'All levels' }, { value: 'intermediate', label: 'Intermediate' }, { value: 'advanced', label: 'Advanced' }]} />
      </div>
      <p role="status" className="mb-3 text-sm text-fg-2">{found.length} {found.length === 1 ? 'pattern' : 'patterns'}</p>
      {found.length === 0 ? (
        <Message kind="empty" title="No patterns match" action={<Button onClick={() => { setQuery(''); setDifficulty('all') }}>Clear search</Button>}>Try a different word or level.</Message>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {found.map((p) => (
            <li key={p.slug}>
              <Link href={`/patterns/${p.slug}`} className="block h-full rounded-card border border-line bg-surface p-5 transition-colors hover:border-accent">
                <span className="font-mono text-xs text-violet-text">{categoryLabels[p.category]}</span>
                <h2 className="mt-2 text-xl font-semibold">{p.title}</h2>
                <p className="mt-2 text-fg-2">{p.summary}</p>
                <span className="mt-4 flex flex-wrap gap-2"><Badge>{difficultyLabels[p.difficulty]}</Badge><Badge>{p.minutes} min</Badge><Badge>Not Started</Badge></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
