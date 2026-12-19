import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Component, type ReactNode, startTransition, useOptimistic, useState, useTransition } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that the server's copy of the chores starts afresh.
async function load() {
  vi.resetModules()
  return {
    flat: await import('./samples/flat'),
    changes: await import('./samples/changes'),
    chores: await import('./samples/chores'),
    app: await import('./samples/app'),
    chores1: await import('./samples/chores-1'),
    chores2: await import('./samples/chores-2'),
    tick: await import('./samples/tick'),
    ticks: await import('./samples/ticks'),
    chat: await import('./samples/chat'),
    recap: await import('./samples/recap'),
    realWrong: await import('./samples/mistake-real-wrong'),
    realRight: await import('./samples/mistake-real-right'),
    queueWrong: await import('./samples/mistake-queue-wrong'),
    queueRight: await import('./samples/mistake-queue-right'),
    keyWrong: await import('./samples/mistake-key-wrong'),
    keyRight: await import('./samples/mistake-key-right'),
    silentWrong: await import('./samples/mistake-silent-wrong'),
    silentRight: await import('./samples/mistake-silent-right'),
    questionOutside: await import('./samples/question-outside'),
    starterApp: await import('./samples/challenge/starter/app'),
  }
}

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

/** Moves time on in short steps, so that React shows what arrives at each moment. */
async function after(ms: number) {
  for (let left = ms; left > 0; left -= 50) await act(() => vi.advanceTimersByTimeAsync(Math.min(50, left)))
}
async function show(ui: ReactNode) {
  await act(async () => { render(ui) })
}
const box = (name: string) => screen.getByRole('checkbox', { name }) as HTMLInputElement
const tick = (name: string) => act(async () => { fireEvent.click(box(name)) })
const row = (title: string) => screen.queryAllByRole('listitem').find((li) => li.textContent?.includes(title))?.textContent ?? null
const field = () => screen.getByRole('textbox') as HTMLInputElement
async function add(title: string) {
  fireEvent.change(field(), { target: { value: title } })
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Add' })) })
}
const errorsLogged = () => vi.spyOn(console, 'error').mockImplementation(() => {})
const logged = (spy: ReturnType<typeof errorsLogged>) => spy.mock.calls.map((c) => c.map(String).join(' ')).join('\n')

describe('the main example', () => {
  test('a tick shows at once, marked “Saving…”, and stays when the server agrees', async () => {
    const { chores } = await load()
    await show(<chores.ChoreList />)
    await tick('Take the bins out')
    expect(box('Take the bins out').checked).toBe(true)
    expect(row('Take the bins out')).toContain('Saving…')
    await after(850)
    expect(box('Take the bins out').checked).toBe(true)
    expect(row('Take the bins out')).toContain('You')
    expect(row('Take the bins out')).not.toContain('Saving…')
  })

  test('a new chore shows at once, the field empties at once, and the server decides who does it', async () => {
    const { chores } = await load()
    await show(<chores.ChoreList />)
    await add('Buy milk')
    expect(row('Buy milk')).toContain('Saving…')
    expect(field().value).toBe('')
    await after(850)
    expect(row('Buy milk')).toContain('Kofi')
    expect(row('Buy milk')).not.toContain('Saving…')
  })

  test('a refused tick goes back by itself, the message names it, and a flatmate’s chore stays', async () => {
    const { app } = await load()
    await show(<app.App />)
    await tick('Clean the bathroom')
    expect(box('Clean the bathroom').checked).toBe(true)
    await after(300)
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Kofi adds “Descale the kettle”' })) })
    expect(row('Descale the kettle')).toContain('Kofi')
    expect(box('Clean the bathroom').checked).toBe(true)
    await after(550)
    expect(box('Clean the bathroom').checked).toBe(false)
    expect(row('Descale the kettle')).toContain('Kofi')
    expect(screen.getByRole('alert')).toHaveTextContent('“Clean the bathroom” was not ticked. It is Sam’s turn this week.')
  })

  test('a refused chore disappears, and the message says why', async () => {
    const { chores } = await load()
    await show(<chores.ChoreList />)
    await add('Take the bins out')
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    await after(850)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('alert')).toHaveTextContent('“Take the bins out” was not added. It is already on the list.')
  })

  test('two saves that overlap: the first says “Saving…” until the last answer has arrived', async () => {
    const { chores } = await load()
    await show(<chores.ChoreList />)
    await add('Buy milk')
    await after(300)
    await add('Buy bread')
    await after(600) // 0.9 seconds: the answer for the milk arrived at 0.8
    expect(row('Buy milk')).toContain('Saving…')
    expect(row('Buy bread')).toContain('Saving…')
    await after(300) // 1.2 seconds: the bread was answered at 1.1
    expect(row('Buy milk')).toContain('Kofi')
    expect(row('Buy bread')).toContain('Ana')
  })
})

describe('the problem', () => {
  test('1: waiting for the server, nothing happens for 0.8 seconds, and a second tap is refused', async () => {
    const { chores1 } = await load()
    await show(<chores1.ChoreList />)
    await tick('Take the bins out')
    expect(box('Take the bins out').checked).toBe(false)
    await after(850)
    expect(box('Take the bins out').checked).toBe(true)

    fireEvent.change(field(), { target: { value: 'Buy milk' } })
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Add' })) })
    expect(row('Buy milk')).toBeNull()
    expect(field().value).toBe('Buy milk')
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Add' })) })
    await after(850)
    expect(screen.getAllByRole('listitem').filter((li) => li.textContent?.includes('Buy milk'))).toHaveLength(1)
    expect(screen.getByRole('alert')).toHaveTextContent('It is already on the list.')
  })

  test('2: by hand, a refusal puts back the old list, without the flatmate’s chore', async () => {
    const { chores2, flat } = await load()
    await show(<chores2.ChoreList />)
    await tick('Clean the bathroom')
    expect(box('Clean the bathroom').checked).toBe(true)
    expect(row('Clean the bathroom')).not.toContain('Saving…')
    await after(300)
    await act(async () => { flat.flatmateAdds('Kofi', 'Descale the kettle') })
    expect(row('Descale the kettle')).toContain('Kofi')
    await after(550)
    expect(box('Clean the bathroom').checked).toBe(false)
    expect(row('Descale the kettle')).toBeNull()
  })
})

describe('the concept', () => {
  test('set outside a transition, the optimistic value does not show, and React says so', async () => {
    const { questionOutside } = await load()
    const spy = errorsLogged()
    await show(<questionOutside.ChoreRow id="bins" title="Take the bins out" />)
    await tick('Take the bins out')
    expect(box('Take the bins out').checked).toBe(false)
    expect(logged(spy)).toContain('An optimistic state update occurred outside a transition or action')
    await after(850)
    expect(box('Take the bins out').checked).toBe(true)
  })

  test('an error that the action does not catch: a boundary shows it only with startTransition from useTransition', async () => {
    errorsLogged()
    class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
      state = { failed: false }
      static getDerivedStateFromError() { return { failed: true } }
      render() { return this.state.failed ? <p role="alert">The error boundary caught it.</p> : this.props.children }
    }
    for (const kind of ['useTransition', 'react'] as const) {
      cleanup()
      const uncaught: string[] = []
      const onError = (event: ErrorEvent) => { uncaught.push(String(event.error?.message)); event.preventDefault() }
      window.addEventListener('error', onError)
      let fail!: () => void
      function Row() {
        const [done] = useState(false)
        const [shownDone, setShownDone] = useOptimistic(done)
        const [, fromHook] = useTransition()
        const start = kind === 'useTransition' ? fromHook : startTransition
        const tickIt = () => start(async () => {
          setShownDone(true)
          await new Promise<void>((_, reject) => { fail = () => reject(new Error('The server did not answer')) })
        })
        return <label><input type="checkbox" checked={shownDone} onChange={tickIt} /> Take the bins out</label>
      }
      await show(<Boundary><Row /></Boundary>)
      await tick('Take the bins out')
      expect(box('Take the bins out').checked).toBe(true)
      await act(async () => { fail() })
      await act(async () => { await vi.advanceTimersByTimeAsync(50) })
      window.removeEventListener('error', onError)
      if (kind === 'useTransition') {
        expect(screen.getByRole('alert')).toHaveTextContent('The error boundary caught it.')
        expect(uncaught).toEqual([])
      } else {
        expect(box('Take the bins out').checked).toBe(false)
        expect(screen.queryByRole('alert')).toBeNull()
        expect(uncaught).toEqual(['The server did not answer'])
      }
    }
  })
})

describe('implementations', () => {
  test('basic: one tick, with “Saving…” until the server agrees, and back by itself when it does not', async () => {
    const { tick: basic } = await load()
    await show(<><basic.ChoreRow id="bins" title="Take the bins out" /><basic.ChoreRow id="bathroom" title="Clean the bathroom" /></>)
    await tick('Take the bins out')
    await tick('Clean the bathroom')
    expect(box('Take the bins out').checked).toBe(true)
    expect(screen.getAllByText(/Saving…/)).toHaveLength(2)
    await after(850)
    expect(box('Take the bins out').checked).toBe(true)
    expect(box('Clean the bathroom').checked).toBe(false)
    expect(screen.queryByText(/Saving…/)).toBeNull()
  })

  test('improved: a list, with a message for a refusal', async () => {
    const { ticks } = await load()
    await show(<ticks.ChoreList />)
    await tick('Water the plants')
    await tick('Clean the bathroom')
    expect(box('Water the plants').checked).toBe(false)
    expect(row('Water the plants')).toContain('Saving…')
    await after(850)
    expect(box('Water the plants').checked).toBe(false)
    expect(row('Water the plants')).toContain('You')
    expect(box('Clean the bathroom').checked).toBe(false)
    expect(screen.getByRole('alert')).toHaveTextContent('“Clean the bathroom” was not ticked. It is Sam’s turn this week.')
  })

  test('typescript: withChange marks what is not saved, and withSaved keeps each chore in its place', async () => {
    const { changes, flat } = await load()
    const ticked = changes.withChange(flat.firstChores, { type: 'tick', id: 'bins', done: true })
    expect(ticked[0]).toEqual({ ...flat.firstChores[0], done: true, saving: true })
    expect(changes.withChange(flat.firstChores, { type: 'add', id: 'x', title: 'Buy milk' }).at(-1)).toEqual({ id: 'x', title: 'Buy milk', done: false, who: '', saving: true })
    const saved = changes.withSaved(flat.firstChores, { ...flat.firstChores[0]!, done: true })
    expect(saved.map((c) => c.id)).toEqual(['bins', 'bathroom', 'plants'])
    expect(flat.firstChores[0]!.done).toBe(false)
  })

  test('real world: a message shows at once, and one that fails stays, with a way to send it again', async () => {
    const { chat } = await load()
    let fail = true
    const send = vi.fn(async (message: { id: string; text: string }) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      if (fail) throw new Error('No network')
      return message
    })
    await show(<chat.Chat send={send} />)
    fireEvent.change(field(), { target: { value: 'Who has the spare key?' } })
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Send' })) })
    expect(row('Who has the spare key?')).toContain('Sending…')
    expect(field().value).toBe('')
    await after(550)
    expect(row('Who has the spare key?')).not.toContain('Sending…')
    fail = false
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Not sent. Send again' })) })
    expect(row('Who has the spare key?')).toContain('Sending…')
    await after(550)
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(row('Who has the spare key?')).toBe('Who has the spare key? ')
    expect(send).toHaveBeenCalledTimes(2)
  })

  test('the recap: a tick at once, and a refusal that goes back with a message', async () => {
    const { recap } = await load()
    await show(<recap.ChoreList />)
    await tick('Take the bins out')
    await tick('Clean the bathroom')
    expect(box('Take the bins out').checked).toBe(true)
    expect(box('Clean the bathroom').checked).toBe(true)
    await after(850)
    expect(box('Take the bins out').checked).toBe(true)
    expect(box('Clean the bathroom').checked).toBe(false)
    expect(screen.getByRole('alert')).toHaveTextContent('“Clean the bathroom” was not ticked.')
  })

  test('the starter of the challenge runs in the playground, with a slow server and Kofi’s button', async () => {
    const { starterApp } = await load()
    await show(<starterApp.App />)
    await tick('Take the bins out')
    await after(850)
    expect(box('Take the bins out').checked).toBe(true)
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Kofi adds a chore' })) })
    expect(row('Descale the kettle')).toContain('Kofi')
  })
})

describe('mistakes', () => {
  test('forgetting the real state: the new chore disappears when the action ends', async () => {
    const { realWrong, realRight } = await load()
    await show(<realWrong.ChoreList />)
    await add('Buy milk')
    expect(row('Buy milk')).toContain('Saving…')
    await after(850)
    expect(row('Buy milk')).toBeNull()
    cleanup()
    await show(<realRight.ChoreList />)
    await add('Buy bread')
    await after(850)
    expect(row('Buy bread')).not.toBeNull()
  })

  test('changes in a queue: with useActionState, the second chore appears only when the first is saved', async () => {
    const { queueWrong, queueRight } = await load()
    await show(<queueWrong.ChoreList />)
    await add('Buy milk')
    expect(field().value).toBe('Buy milk') // a form’s action empties the field only when it ends
    await add('Buy bread')
    expect(row('Buy milk')).toContain('Saving…')
    expect(row('Buy bread')).toBeNull()
    await after(850)
    expect(row('Buy bread')).toContain('Saving…')
    await after(850)
    expect(row('Buy bread')).not.toContain('Saving…')
    cleanup()
    await show(<queueRight.ChoreList />)
    await add('Defrost the freezer')
    await add('Sweep the stairs')
    expect(row('Defrost the freezer')).toContain('Saving…')
    expect(row('Sweep the stairs')).toContain('Saving…')
    await after(850) // an action left waiting would hold back the actions of the next test
  })

  test('a temporary id as the key: the saved row is a new element, and the focus is lost', async () => {
    const { keyWrong, keyRight } = await load()
    for (const [List, keeps] of [[keyWrong.ChoreList, false], [keyRight.ChoreList, true]] as const) {
      cleanup()
      await show(<List />)
      await add(keeps ? 'Buy bread' : 'Buy milk')
      const link = screen.getByRole('link', { name: keeps ? 'Buy bread' : 'Buy milk' })
      link.focus()
      await after(850)
      const saved = screen.getByRole('link', { name: keeps ? 'Buy bread' : 'Buy milk' })
      expect(saved === link).toBe(keeps)
      expect(document.activeElement === saved).toBe(keeps)
    }
  })

  test('a refusal without a word: the tick goes back, and nothing says so', async () => {
    const { silentWrong, silentRight } = await load()
    await show(<silentWrong.ChoreList />)
    await tick('Clean the bathroom')
    await after(850)
    expect(box('Clean the bathroom').checked).toBe(false)
    expect(screen.queryByRole('alert')).toBeNull()
    cleanup()
    await show(<silentRight.ChoreList />)
    await tick('Clean the bathroom')
    await after(850)
    expect(screen.getByRole('alert')).toHaveTextContent('“Clean the bathroom” was not ticked. It is Sam’s turn this week.')
  })
})
