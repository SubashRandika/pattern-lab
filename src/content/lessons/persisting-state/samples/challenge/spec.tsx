import { act } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/crossword'

const delay = 150

/** A storage that counts its writes, and can refuse, as a full or a forbidden one does. */
function fakeStorage(crossword?: string) {
  const values = new Map<string, string>()
  if (crossword !== undefined) values.set('crossword', crossword)
  const storage = {
    writes: 0,
    refuses: false,
    getItem(key: string) {
      if (storage.refuses) throw new DOMException('The storage cannot be used.', 'SecurityError')
      return values.get(key) ?? null
    },
    setItem(key: string, value: string) {
      if (storage.refuses) throw new DOMException('The storage is full.', 'QuotaExceededError')
      storage.writes++
      values.set(key, value)
    },
    text: () => values.get('crossword') ?? 'nothing',
    put: (value: string) => { values.set('crossword', value) },
    /** What is saved for a clue. */
    answer(id: string): unknown {
      try {
        return JSON.parse(storage.text())?.answers?.[id]
      } catch {
        return undefined
      }
    },
  }
  return storage
}
const save = (answers: Record<string, string>) => JSON.stringify({ version: 2, answers })

export default function checks({ Crossword }: typeof Solution): Check[] {
  function setUp(t: CheckTools, crossword?: string, refuses = false) {
    const storage = fakeStorage(crossword)
    storage.refuses = refuses
    const puzzle = <Crossword storage={storage} delay={delay} />
    const field = (name: string) => t.screen.getByLabelText(new RegExp(name)) as HTMLInputElement
    /** Waits longer than the pause after the last letter. */
    const pause = () => act(async () => { await new Promise((resolve) => setTimeout(resolve, delay + 100)) })
    return { storage, puzzle, field, pause }
  }

  return [
    {
      name: 'Saved answers come back when the app opens again',
      async run(t) {
        const { storage, puzzle, field, pause } = setUp(t, save({ '1a': 'DAY' }))
        t.render(puzzle)
        t.expect(field('1 across').value === 'DAY', `The save has DAY for 1 across, and the field shows “${field('1 across').value}”.`)
        await t.user.type(field('2 down'), 'PEN')
        await pause()
        t.expect(storage.answer('2d') === 'PEN' && storage.answer('1a') === 'DAY', `Somebody typed PEN for 2 down. Save {"version":2,"answers":{…}} under the key “crossword”, with the other answers in it. What is saved: ${storage.text()}`)
      },
    },
    {
      name: 'A save from the first version still opens',
      run(t) {
        const { puzzle, field } = setUp(t, '["DAY","PEN",""]')
        t.render(puzzle)
        t.expect(field('1 across').value === 'DAY' && field('2 down').value === 'PEN', `The first version saved a list, ["DAY","PEN",""], in the order of the clues. The first two fields show “${field('1 across').value}” and “${field('2 down').value}”.`)
      },
    },
    {
      name: 'Broken data opens an empty puzzle that works',
      async run(t) {
        for (const text of ['{oops', '7']) {
          const error = t.errorFrom(setUp(t, text).puzzle)
          t.expect(error === null, `The saved text is ${text}, and the page breaks with “${error}”. Start with an empty puzzle instead.`)
        }
        const { puzzle, field } = setUp(t, '{oops')
        t.render(puzzle)
        await t.user.type(field('1 across'), 'DAY')
        t.expect(field('1 across').value === 'DAY', `After broken data, typing DAY in 1 across shows “${field('1 across').value}”.`)
      },
    },
    {
      name: 'Typing quickly saves once',
      async run(t) {
        const { storage, puzzle, field, pause } = setUp(t)
        t.render(puzzle)
        await pause()
        storage.writes = 0
        await t.user.type(field('1 across'), 'DAY')
        await pause()
        t.expect(storage.answer('1a') === 'DAY', `After a pause, DAY should be saved for 1 across. What is saved: ${storage.text()}`)
        t.expect(storage.writes === 1, `Three letters typed quickly were saved ${storage.writes} times. Save once, when nothing has changed for \`delay\` milliseconds.`)
      },
    },
    {
      name: 'Hiding the page saves what still waits',
      async run(t) {
        const { storage, puzzle, field } = setUp(t)
        t.render(puzzle)
        await t.user.type(field('1 across'), 'DAY')
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' })
        try {
          await act(async () => {
            document.dispatchEvent(new Event('visibilitychange', { bubbles: true }))
            window.dispatchEvent(new Event('pagehide'))
          })
          t.expect(storage.answer('1a') === 'DAY', `Somebody typed DAY and switched to another app at once. What is saved: ${storage.text()}. Listen to visibilitychange on the document, and save when the page is hidden.`)
        } finally {
          Reflect.deleteProperty(document, 'visibilityState')
        }
      },
    },
    {
      name: 'A storage that refuses does not stop the puzzle, and the page says so',
      async run(t) {
        const { puzzle, field, pause } = setUp(t, undefined, true)
        t.render(puzzle)
        await t.user.type(field('1 across'), 'DAY')
        await pause()
        t.expect(field('1 across').value === 'DAY', `The storage refuses, and the field shows “${field('1 across').value}” instead of DAY. Catch the error, and go on.`)
        t.expect(t.screen.queryByRole('status')?.textContent === 'Not saved', 'The answers could not be saved, and nobody is told. Show “Not saved” in the element with role="status".')
      },
    },
    {
      name: 'An answer from another tab appears',
      async run(t) {
        const { storage, puzzle, field } = setUp(t, save({ '1a': 'DAY' }))
        t.render(puzzle)
        storage.put(save({ '1a': 'DAY', '3a': 'ICE' }))
        await act(async () => { window.dispatchEvent(new StorageEvent('storage', { key: 'crossword', newValue: storage.text() })) })
        t.expect(field('3 across').value === 'ICE', `Another tab saved ICE for 3 across, and the field shows “${field('3 across').value}”. Listen to the storage event of the window, and read the save again.`)
      },
    },
  ]
}
