import { IDBFactory } from 'fake-indexeddb'
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { deleteDraft, loadDraft, saveDraft } from './drafts'

beforeEach(() => vi.stubGlobal('indexedDB', new IDBFactory()))
afterEach(() => vi.unstubAllGlobals())

test('there is no draft at first', async () => expect(await loadDraft('a')).toBeNull())
test('a saved draft comes back, and only for its own key', async () => {
  expect(await saveDraft('a', { 'x.tsx': 'mine' })).toBe(true)
  expect(await loadDraft('a')).toEqual({ 'x.tsx': 'mine' })
  expect(await loadDraft('b')).toBeNull()
})
test('a deleted draft is gone', async () => {
  await saveDraft('a', { 'x.tsx': 'mine' })
  await deleteDraft('a')
  expect(await loadDraft('a')).toBeNull()
})
test('without storage, saving says so and loading finds nothing', async () => {
  vi.stubGlobal('indexedDB', undefined)
  expect(await saveDraft('a', { 'x.tsx': 'mine' })).toBe(false)
  expect(await loadDraft('a')).toBeNull()
})
test('a damaged draft is ignored', async () => {
  const { openDatabase } = await import('@/lib/database')
  await (await openDatabase()).put('drafts', { key: 'a', files: { 'x.tsx': 42 } as unknown as Record<string, string>, savedAt: '' })
  expect(await loadDraft('a')).toBeNull()
})
