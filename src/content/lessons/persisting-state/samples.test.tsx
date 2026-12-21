import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState, type ReactNode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { App } from './samples/app'
import { Crossword } from './samples/crossword'
import { Crossword as SavesAll } from './samples/crossword-1'
import { Crossword as Updated } from './samples/crossword-2'
import { CrosswordPage } from './samples/on-the-server'
import { readSave, writeSave } from './samples/save'
import { PlayerName } from './samples/simple-save'
import { pretendStorage, type Store } from './samples/storage'
import { ThemeButton } from './samples/recap'
import * as versionWrong from './samples/mistake-version-wrong'
import * as versionRight from './samples/mistake-version-right'
import * as tabsWrong from './samples/mistake-tabs-wrong'
import * as tabsRight from './samples/mistake-tabs-right'
import * as tokenWrong from './samples/mistake-token-wrong'
import * as tokenRight from './samples/mistake-token-right'
import { usePuzzle as useBuggyPuzzle } from './samples/question-bug'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  localStorage.clear()
})

const field = (name: RegExp | string) => screen.getByLabelText(name) as HTMLInputElement
const button = (name: string) => screen.getByRole('button', { name })
const wait = (ms: number) => act(() => new Promise((resolve) => setTimeout(resolve, ms)))
const saved = (storage: { values: Record<string, string> }) => JSON.parse(storage.values.crossword ?? 'null')
const old = '["DAY","PEN",""]'

/** Runs the code, and returns the error it throws, while React logs it. */
function errorOf(run: () => void): string {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  try {
    run()
    return ''
  } catch (error) {
    return String(error)
  }
}

describe('the problem', () => {
  test('saving in an effect writes when the page opens and at every key', async () => {
    const storage = pretendStorage()
    const write = vi.spyOn(storage, 'setItem')
    const user = userEvent.setup()
    render(<SavesAll storage={storage} />)
    expect(write).toHaveBeenCalledTimes(1)
    await user.type(field(/Not the night/), 'DAY')
    expect(write).toHaveBeenCalledTimes(4)
    expect(storage.values.crossword).toBe('["DAY","",""]')
  })

  test('a full storage then takes the page down', () => {
    const storage = pretendStorage()
    storage.full = true
    expect(errorOf(() => render(<SavesAll storage={storage} />))).toContain('QuotaExceededError')
    expect(document.querySelector('input')).toBe(null)
  })

  test('after an update that changes the shape, an old save breaks the page', () => {
    expect(errorOf(() => render(<Updated storage={pretendStorage({ crossword: old })} />))).toContain('TypeError')
    expect(errorOf(() => render(<Updated storage={pretendStorage()} />))).toBe('')
  })
})

describe('reading and writing', () => {
  test('nothing saved, broken data, another shape and a storage that refuses all give an empty puzzle', () => {
    for (const text of ['{oops', '7', 'null', '{"version":3,"answers":{}}', '{"version":2,"answers":{"1a":5}}', '{"version":2}', '[1,2]']) {
      expect(readSave(pretendStorage({ crossword: text }))).toEqual({})
    }
    expect(readSave(pretendStorage())).toEqual({})
    const refuse = () => { throw new DOMException('refused', 'SecurityError') }
    const refuses: Store = { getItem: refuse, setItem: refuse }
    expect(readSave(refuses)).toEqual({})
    expect(writeSave(refuses, { '1a': 'DAY' })).toBe(false)
  })

  test('the first version moves to the new shape, and the next save is written in it', () => {
    const storage = pretendStorage({ crossword: old })
    expect(readSave(storage)).toEqual({ '1a': 'DAY', '2d': 'PEN', '3a': '' })
    expect(writeSave(storage, { '3a': 'ICE' })).toBe(true)
    expect(saved(storage)).toEqual({ version: 2, answers: { '1a': 'DAY', '2d': 'PEN', '3a': 'ICE' } })
  })

  test('what JSON changes', () => {
    const back = JSON.parse(JSON.stringify({ at: new Date(0), names: new Map([[1, 'a']]), score: NaN, note: undefined }))
    expect(back).toEqual({ at: '1970-01-01T00:00:00.000Z', names: {}, score: null })
    expect('note' in back).toBe(false)
  })
})

describe('the crossword', () => {
  test('typing quickly saves once, after the pause, and the answers come back when the app opens again', async () => {
    const storage = pretendStorage()
    const write = vi.spyOn(storage, 'setItem')
    const user = userEvent.setup()
    const { unmount } = render(<Crossword storage={storage} delay={150} />)
    await user.type(field(/^1 across/), 'day')
    expect(write).not.toHaveBeenCalled()
    await wait(250)
    expect(write).toHaveBeenCalledTimes(1)
    expect(saved(storage)).toEqual({ version: 2, answers: { '1a': 'DAY' } })
    unmount()
    render(<Crossword storage={storage} />)
    expect(field(/^1 across/)).toHaveValue('DAY')
    expect(write).toHaveBeenCalledTimes(1) // closing and opening wrote nothing
  })

  test('hiding the page, or leaving the puzzle, saves what still waits', async () => {
    const storage = pretendStorage()
    const user = userEvent.setup()
    const { unmount } = render(<Crossword storage={storage} delay={60_000} />)
    await user.type(field(/^1 across/), 'day')
    const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden')
    act(() => { document.dispatchEvent(new Event('visibilitychange')) })
    expect(saved(storage).answers).toEqual({ '1a': 'DAY' })
    visibility.mockRestore()
    await user.type(field(/^2 down/), 'pen')
    unmount()
    expect(saved(storage).answers).toEqual({ '1a': 'DAY', '2d': 'PEN' })
  })

  test('a storage that refuses does not stop the puzzle, which says so, and saves everything once it can', async () => {
    const storage = pretendStorage()
    storage.full = true
    const user = userEvent.setup()
    render(<Crossword storage={storage} delay={20} />)
    await user.type(field(/^1 across/), 'day')
    await wait(80)
    expect(field(/^1 across/)).toHaveValue('DAY')
    expect(screen.getByRole('status')).toHaveTextContent('Not saved.')
    storage.full = false
    await user.type(field(/^2 down/), 'pen')
    await wait(80)
    expect(screen.getByRole('status')).toHaveTextContent('')
    expect(saved(storage).answers).toEqual({ '1a': 'DAY', '2d': 'PEN' })
  })

  test('answers from another tab appear, what is typed here stays, and other keys are ignored', async () => {
    const storage = pretendStorage()
    const user = userEvent.setup()
    render(<Crossword storage={storage} delay={60_000} />)
    await user.type(field(/^1 across/), 'day')
    writeSave(storage, { '2d': 'PEN' })
    const tell = (key: string) => act(() => { window.dispatchEvent(new StorageEvent('storage', { key })) })
    tell('theme')
    expect(field(/^2 down/)).toHaveValue('')
    tell('crossword')
    expect(field(/^2 down/)).toHaveValue('PEN')
    expect(field(/^1 across/)).toHaveValue('DAY')
  })

  test('the playground opens the app again, with an old and with a broken save', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(field(/^3 across/), 'ice')
    await user.click(button('Open the app again'))
    expect(field(/^3 across/)).toHaveValue('ICE')
    await user.click(button('Open it with an old save'))
    expect(field(/^2 down/)).toHaveValue('PEN')
    await user.click(button('Open it with a broken save'))
    expect(field(/^2 down/)).toHaveValue('')
    await user.click(button('What is saved?'))
    expect(screen.getByText('{oops')).toBeInTheDocument()
  })
})

test('a name and a theme are kept in localStorage, and still work without one', async () => {
  const user = userEvent.setup()
  const { unmount } = render(<><PlayerName /><ThemeButton /></>)
  await user.type(field('Your name'), 'Ada')
  await user.click(button('Theme: dark'))
  expect(localStorage.getItem('player')).toBe('Ada')
  expect(localStorage.getItem('theme')).toBe('"light"')
  unmount()
  const refuse = () => { throw new DOMException('refused', 'SecurityError') }
  vi.stubGlobal('localStorage', { getItem: refuse, setItem: refuse })
  render(<><PlayerName /><ThemeButton /></>)
  await user.type(field('Your name'), 'Bo')
  expect(field('Your name')).toHaveValue('Bo')
  await user.click(button('Theme: dark'))
  expect(button('Theme: light')).toBeInTheDocument()
})

describe('a page the server renders', () => {
  /** Puts the server’s page in the document and lets React take it over. */
  async function hydrate(ui: ReactNode, html: string) {
    const box = document.body.appendChild(document.createElement('div'))
    box.innerHTML = html
    const recovered: string[] = []
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const root = await act(async () => hydrateRoot(box, ui, { onRecoverableError: (error) => recovered.push(String(error)) }))
    return { box, recovered, done: () => { act(() => root.unmount()); box.remove() } }
  }

  test('reading the storage in the first render does not match the server’s page', async () => {
    let onServer = true
    function Name() {
      const [name] = useState(() => (onServer ? 'nobody' : localStorage.getItem('player')))
      return <p>{name}</p>
    }
    localStorage.setItem('player', 'Ada')
    const html = renderToString(<Name />)
    onServer = false
    const { recovered, done } = await hydrate(<Name />, html)
    expect(recovered.join()).toContain('Hydration failed')
    done()
  })

  test('the crossword waits until it is in the browser, and matches', async () => {
    localStorage.setItem('crossword', old)
    const html = renderToString(<CrosswordPage />)
    expect(html).toContain('Opening your puzzle…')
    const { box, recovered, done } = await hydrate(<CrosswordPage />, html)
    expect(recovered).toEqual([])
    expect(box.querySelector('input')).toHaveValue('DAY')
    done()
  })
})

describe('mistakes', () => {
  test('throwing away what an older app saved', () => {
    expect(versionWrong.readSave(pretendStorage({ crossword: old }))).toEqual({})
    expect(versionRight.readSave(pretendStorage({ crossword: old }))).toEqual({ '1a': 'DAY', '2d': 'PEN', '3a': '' })
  })

  test('two tabs that each save everything they know: the last one wins', async () => {
    const play = async (usePuzzle: typeof tabsWrong.usePuzzle) => {
      const storage = pretendStorage()
      function Tab({ name, id, text }: { name: string; id: string; text: string }) {
        const { fillIn } = usePuzzle(storage)
        return <button onClick={() => fillIn(id, text)}>{name}</button>
      }
      const user = userEvent.setup()
      const { unmount } = render(<><Tab name="one" id="1a" text="DAY" /><Tab name="two" id="2d" text="PEN" /></>)
      await user.click(button('one'))
      await user.click(button('two'))
      unmount()
      return saved(storage).answers
    }
    expect(await play(tabsWrong.usePuzzle)).toEqual({ '2d': 'PEN' })
    expect(await play(tabsRight.usePuzzle)).toEqual({ '1a': 'DAY', '2d': 'PEN' })
  })

  test('a token in the storage can be read by any script of the page', async () => {
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ token: 'secret' })))
    await tokenWrong.signIn('ada', 'pw')
    expect(localStorage.getItem('token')).toBe('secret')
    localStorage.clear()
    expect(await tokenRight.signIn('ada', 'pw')).toBe(true)
    expect(localStorage).toHaveLength(0)
  })

  test('the question: a cleanup that only stops the timer loses the last letters', async () => {
    const storage = pretendStorage()
    function Puzzle() {
      const { answers, setAnswers } = useBuggyPuzzle(storage)
      return <input aria-label="1 across" value={answers['1a'] ?? ''} onChange={(event) => setAnswers({ '1a': event.target.value })} />
    }
    const user = userEvent.setup()
    const { unmount } = render(<Puzzle />)
    await user.type(field('1 across'), 'DAY')
    unmount()
    await wait(600)
    expect(storage.values.crossword).toBeUndefined()
  })
})
