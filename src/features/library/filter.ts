import { categoryLabels, classificationLabels, difficultyLabels } from '@/content/labels'
import type { Topic } from '@/content/schema'
import { levels } from '@/engines/progress/level'

/** The values each filter allows. The first is the default and stays out of the address. */
const allowed = {
  category: ['all', ...Object.keys(categoryLabels)],
  difficulty: ['all', ...Object.keys(difficultyLabels)],
  status: ['all', ...levels],
  type: ['all', ...Object.keys(classificationLabels)],
  time: ['all', 'short', 'long'],
  sort: ['default', 'title', 'difficulty', 'time'],
  view: ['grid', 'list'],
}
type Choice = keyof typeof allowed
const choices = Object.keys(allowed) as Choice[]
export type Filters = Record<Choice | 'q', string>

/** Lessons up to this many minutes count as short. */
export const shortMinutes = 40

export function parseFilters(search: string): Filters {
  const params = new URLSearchParams(search)
  const value = (key: Choice) => {
    const found = params.get(key)
    return found && allowed[key].includes(found) ? found : allowed[key][0]!
  }
  return { q: params.get('q') ?? '', ...(Object.fromEntries(choices.map((key) => [key, value(key)])) as Record<Choice, string>) }
}

export const noFilters = parseFilters('')

export function toSearch(filters: Filters): string {
  const params = new URLSearchParams()
  if (filters.q) params.set('q', filters.q)
  for (const key of choices) if (filters[key] !== allowed[key][0]) params.set(key, filters[key])
  const search = params.toString()
  return search && `?${search}`
}

const wordsIn = (text: string) => text.toLowerCase().split(/\s+/).filter(Boolean)

/** Guides whose words match the search. With other filters in use, a guide must also compare one of the lessons they leave. */
export function findGuides<G extends { title: string; summary: string; lessons: readonly string[] }>(guides: readonly G[], topics: readonly Topic[], filters: Filters, levelOf: (topic: Topic) => string): G[] {
  const left = applyFilters(topics, { ...filters, q: '' }, levelOf)
  return guides.filter((g) => {
    const compared = topics.filter((t) => g.lessons.includes(t.id))
    const text = [g.title, g.summary, ...compared.flatMap((t) => [t.title, ...t.aliases])].join(' ').toLowerCase()
    return wordsIn(filters.q).every((word) => text.includes(word)) && left.some((t) => compared.includes(t))
  })
}

const difficultyOrder = Object.keys(difficultyLabels)
const sorters: Record<string, (a: Topic, b: Topic) => number> = {
  title: (a, b) => a.title.localeCompare(b.title),
  difficulty: (a, b) => difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty),
  time: (a, b) => a.minutes - b.minutes,
}

export function applyFilters(topics: readonly Topic[], filters: Filters, levelOf: (topic: Topic) => string): Topic[] {
  const words = wordsIn(filters.q)
  const is = (key: Choice, value: string) => filters[key] === 'all' || filters[key] === value
  const found = topics.filter((t) => {
    const text = [t.title, t.summary, categoryLabels[t.category], ...t.aliases].join(' ').toLowerCase()
    return words.every((word) => text.includes(word))
      && is('category', t.category) && is('difficulty', t.difficulty) && (is('type', t.classification) || t.secondary.some((c) => c === filters.type))
      && is('time', t.minutes <= shortMinutes ? 'short' : 'long') && is('status', levelOf(t))
  })
  const sorter = sorters[filters.sort]
  return sorter ? found.sort(sorter) : found
}
