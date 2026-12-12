// @vitest-environment node
import { expect, test, vi } from 'vitest'
import { lessons, paths, sampleSource, topics } from '.'

// As on Windows, where Git may give files other line endings.
vi.mock('node:fs', async (original) => {
  const fs = await original<typeof import('node:fs')>()
  return { ...fs, readFileSync: (path: string) => fs.readFileSync(path, 'utf8').replace(/\r?\n/g, '\r\n') }
})

// Importing the content validates it, so these tests also fail when any of it is wrong.
test('every topic has a complete lesson', () => expect(lessons.map((l) => l.id)).toEqual(topics.map((t) => t.id)))
test('there is a learning path', () => expect(paths).not.toHaveLength(0))
test('code has the same line endings everywhere, so unedited code is not taken for a change', () => {
  const source = sampleSource('render-props', lessons.find((l) => l.id === 'render-props')!.playground!.entry)
  expect(source).toContain('\n')
  expect(source).not.toContain('\r')
})
