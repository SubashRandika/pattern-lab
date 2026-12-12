import { expect, test, vi } from 'vitest'
import type { Evidence } from './evidence'
import type { ProgressRepository } from './repository'
import { createProgressStore } from './store'

const saved: Evidence = { id: 'old', v: 1, at: '2026-12-10T10:00:00.000Z', localDay: '2026-12-10', lessonId: 'render-props', type: 'section-opened', section: 'discover' }
const open = (section: 'discover' | 'concept') => ({ type: 'section-opened', lessonId: 'render-props', section }) as const

function fakeRepository(over: Partial<ProgressRepository> = {}) {
  const added: Evidence[] = []
  const repo: ProgressRepository = { load: async () => ({ evidence: [saved], rejected: 0 }), save: async (list) => { added.push(...list) }, ...over }
  return { repo, added }
}
const make = (repo: ProgressRepository) => createProgressStore(async () => repo, () => new Date(2026, 11, 11, 9, 0))

test('starts as loading, then shows saved evidence', async () => {
  const store = make(fakeRepository().repo)
  expect(store.getSnapshot()).toMatchObject({ status: 'loading', evidence: [] })
  await store.load()
  expect(store.getSnapshot()).toMatchObject({ status: 'ready', evidence: [saved], storage: 'saved' })
})

test('the snapshot only changes when something changes', async () => {
  const store = make(fakeRepository().repo)
  await store.load()
  expect(store.getSnapshot()).toBe(store.getSnapshot())
})

test('subscribing loads saved evidence and notifies', async () => {
  const store = make(fakeRepository().repo)
  const listener = vi.fn()
  store.subscribe(listener)
  await vi.waitFor(() => expect(store.getSnapshot().status).toBe('ready'))
  expect(listener).toHaveBeenCalled()
})

test('an unsubscribed listener hears nothing more', async () => {
  const store = make(fakeRepository().repo)
  await store.load()
  const listener = vi.fn()
  store.subscribe(listener)()
  await store.record(open('concept'))
  expect(listener).not.toHaveBeenCalled()
})

test('recording adds complete evidence and saves it', async () => {
  const { repo, added } = fakeRepository()
  const store = make(repo)
  await store.record(open('concept'))
  expect(added).toHaveLength(1)
  expect(added[0]).toMatchObject({ v: 1, localDay: '2026-12-11', lessonId: 'render-props', type: 'section-opened', section: 'concept' })
  expect(added[0]!.id).toBeTruthy()
  expect(store.getSnapshot().evidence).toEqual([saved, added[0]])
})

test('evidence recorded before loading finishes is not lost', async () => {
  const { repo, added } = fakeRepository()
  const store = make(repo)
  await Promise.all([store.record(open('concept')), store.load()])
  expect(store.getSnapshot().evidence).toEqual([saved, added[0]])
})

test('opening the same section twice in a day counts once', async () => {
  const { repo, added } = fakeRepository()
  const store = make(repo)
  await Promise.all([store.record(open('concept')), store.record(open('concept'))])
  expect(added).toHaveLength(1)
})

test('completing the same section twice in a day counts once', async () => {
  const { repo, added } = fakeRepository()
  const store = make(repo)
  const done = { type: 'section-completed', lessonId: 'render-props', section: 'visualize' } as const
  await Promise.all([store.record(done), store.record(done)])
  expect(added).toHaveLength(1)
})

test('opening and completing a section are different things', async () => {
  const { repo, added } = fakeRepository()
  const store = make(repo)
  await store.record(open('concept'))
  await store.record({ ...open('concept'), type: 'section-completed' })
  expect(added).toHaveLength(2)
})

test('opening it again on another day counts again', async () => {
  const { repo, added } = fakeRepository()
  await make(repo).record(open('discover'))
  expect(added).toHaveLength(1)
})

test('attempts are never merged', async () => {
  const { repo, added } = fakeRepository()
  const store = make(repo)
  const attempt = { type: 'assessment-submitted', lessonId: 'render-props', score: 50, wrong: [] } as const
  await store.record(attempt)
  await store.record(attempt)
  expect(added).toHaveLength(2)
})

test('works in memory when storage cannot be opened', async () => {
  const store = createProgressStore(() => Promise.reject(new Error('blocked')))
  await store.record(open('concept'))
  expect(store.getSnapshot()).toMatchObject({ status: 'ready', storage: 'memory' })
  expect(store.getSnapshot().evidence).toHaveLength(1)
})

test('works in memory when saved evidence cannot be read', async () => {
  const store = make(fakeRepository({ load: () => Promise.reject(new Error('disk')) }).repo)
  await store.load()
  expect(store.getSnapshot()).toMatchObject({ status: 'ready', storage: 'memory' })
})

test('keeps going and says so when a save fails', async () => {
  const store = make(fakeRepository({ save: () => Promise.reject(new Error('full')) }).repo)
  await store.record(open('concept'))
  expect(store.getSnapshot().storage).toBe('failed')
  expect(store.getSnapshot().evidence).toHaveLength(2)
})

test('reports unreadable records', async () => {
  const store = make(fakeRepository({ load: async () => ({ evidence: [], rejected: 3 }) }).repo)
  await store.load()
  expect(store.getSnapshot().rejected).toBe(3)
})

const older: Evidence = { ...saved, id: 'older', at: '2026-12-01T10:00:00.000Z', localDay: '2026-12-01' }

test('merging adds what is missing, in order, and saves only that', async () => {
  const { repo, added } = fakeRepository()
  const store = make(repo)
  expect(await store.merge([saved, older, older])).toEqual({ added: 1 })
  expect(store.getSnapshot().evidence).toEqual([older, saved])
  expect(added).toEqual([older])
  expect(await store.merge([saved, older])).toEqual({ added: 0 })
  expect(store.getSnapshot().evidence).toHaveLength(2)
})
test('a merge that cannot be saved changes nothing', async () => {
  const store = make(fakeRepository({ save: () => Promise.reject(new Error('full')) }).repo)
  await expect(store.merge([older])).rejects.toThrow('full')
  expect(store.getSnapshot()).toMatchObject({ evidence: [saved], storage: 'saved' })
})
test('merging works in memory when there is no storage', async () => {
  const store = createProgressStore(() => Promise.reject(new Error('blocked')))
  expect(await store.merge([older])).toEqual({ added: 1 })
})
test('something recorded while a merge is saving is kept', async () => {
  const store = make(fakeRepository().repo)
  await Promise.all([store.merge([older]), store.record(open('concept'))])
  expect(store.getSnapshot().evidence).toHaveLength(3)
})
