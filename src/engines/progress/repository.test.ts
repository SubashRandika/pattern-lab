import { IDBFactory } from 'fake-indexeddb'
import 'fake-indexeddb/auto'
import { deleteDB, openDB } from 'idb'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { Evidence } from './evidence'
import { createIndexedDbRepository } from './repository'

const record: Evidence = { id: 'a', v: 1, at: '2026-12-11T10:00:00.000Z', localDay: '2026-12-11', lessonId: 'render-props', type: 'section-opened', section: 'discover' }

beforeEach(() => vi.stubGlobal('indexedDB', new IDBFactory()))
afterEach(() => vi.unstubAllGlobals())

test('a new learner has no evidence', async () => {
  const repo = await createIndexedDbRepository()
  expect(await repo.load()).toEqual({ evidence: [], rejected: 0 })
})

test('evidence is still there after reopening', async () => {
  await (await createIndexedDbRepository()).save([record])
  expect(await (await createIndexedDbRepository()).load()).toEqual({ evidence: [record], rejected: 0 })
})

test('evidence is returned oldest first', async () => {
  const repo = await createIndexedDbRepository()
  await repo.save([{ ...record, id: 'a', at: '2026-12-12T10:00:00.000Z' }])
  await repo.save([{ ...record, id: 'b', at: '2026-12-11T10:00:00.000Z' }])
  expect((await repo.load()).evidence.map((e) => e.id)).toEqual(['b', 'a'])
})

test('a corrupt record is counted and kept, and the rest still load', async () => {
  const repo = await createIndexedDbRepository()
  await repo.save([record])
  const db = await openDB('patternlab')
  await db.put('evidence', { id: 'broken', type: 'nonsense' })
  expect(await repo.load()).toEqual({ evidence: [record], rejected: 1 })
  expect(await db.count('evidence')).toBe(2)
})

test('upgrading from the first version keeps the evidence and adds drafts', async () => {
  const v1 = await openDB('patternlab', 1, { upgrade: (d) => { d.createObjectStore('evidence', { keyPath: 'id' }) } })
  await v1.put('evidence', record)
  v1.close()
  expect(await (await createIndexedDbRepository()).load()).toEqual({ evidence: [record], rejected: 0 })
  const now = await openDB('patternlab')
  expect(now.version).toBe(2)
  expect([...now.objectStoreNames]).toEqual(['drafts', 'evidence'])
})

test('a database from a newer app version is refused, not damaged', async () => {
  const db = await openDB('patternlab', 99, { upgrade: (d) => { d.createObjectStore('evidence', { keyPath: 'id' }) } })
  await db.put('evidence', record)
  db.close()
  await expect(createIndexedDbRepository()).rejects.toThrow()
  expect(await (await openDB('patternlab', 99)).count('evidence')).toBe(1)
})

test('missing IndexedDB is refused', async () => {
  vi.stubGlobal('indexedDB', undefined)
  await expect(createIndexedDbRepository()).rejects.toThrow()
})

test('several records are saved together, and saving one again changes nothing', async () => {
  const repo = await createIndexedDbRepository()
  await repo.save([record])
  await repo.save([record, { ...record, id: 'b' }])
  expect((await repo.load()).evidence).toHaveLength(2)
})

test('saving works again after the browser closed the database', async () => {
  const repo = await createIndexedDbRepository()
  // Deleting the database closes every connection to it, as clearing site data does.
  await deleteDB('patternlab')
  await repo.save([record])
  expect((await repo.load()).evidence).toEqual([record])
})
