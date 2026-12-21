import { screen, within } from '@testing-library/react'
import { Activity, type ReactNode, Suspense, use, useCallback, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that the counts in desk-data start at zero.
// Short waits, so that the tests run in milliseconds with real timers.
async function load() {
  vi.resetModules()
  const data = await import('./samples/desk-data')
  data.live.every = 100
  data.history.wait = 150
  return {
    data,
    desk1: await import('./samples/desk-1'),
    desk2: await import('./samples/desk-2'),
    basic: await import('./samples/basic'),
    desk: await import('./samples/desk'),
    queue: await import('./samples/queue'),
    recap: await import('./samples/recap'),
    closedWrong: await import('./samples/mistake-closed-wrong'),
    closedRight: await import('./samples/mistake-closed-right'),
    timerWrong: await import('./samples/mistake-timer-wrong'),
    timerRight: await import('./samples/mistake-timer-right'),
    joinedDesk: await import('./samples/mistake-joined-desk'),
    joinedRight: await import('./samples/mistake-joined-right'),
    unread: await import('./samples/question-unread'),
  }
}

// React renders hidden parts after everything visible, between tasks, which act changes: these tests render as a browser does.
const act = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
const roots: Root[] = []
beforeEach(() => { act.IS_REACT_ACT_ENVIRONMENT = false })
afterEach(() => {
  for (const root of roots.splice(0)) root.unmount()
  vi.useRealTimers()
  act.IS_REACT_ACT_ENVIRONMENT = true
  document.body.innerHTML = ''
})

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
async function show(ui: ReactNode) {
  const container = document.body.appendChild(document.createElement('div'))
  const root = createRoot(container)
  roots.push(root)
  root.render(ui)
  await wait(100) // hidden parts render at idle priority, after the rest
  return { container, unmount: () => { root.unmount(); container.remove() } }
}
async function click(name: string) {
  screen.getByRole('button', { name }).click()
  await wait(30)
}
async function type(text: string) {
  const reply = screen.getByRole('textbox', { name: 'Reply' })
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(reply, text)
  reply.dispatchEvent(new Event('input', { bubbles: true }))
  await wait(30)
}
/** Waits until the check passes, for at most half a second. */
async function eventually(check: () => void) {
  for (let left = 500; ; left -= 10) {
    try { return check() } catch (error) { if (left <= 0) throw error }
    await wait(10)
  }
}
// A part that is not displayed has no accessible name, so hidden parts are found by their label.
function conversation(customer: string) {
  const found = document.querySelector<HTMLElement>(`section[aria-label="Conversation with ${customer}"]`)
  if (!found) throw new Error(`No conversation with ${customer}`)
  return found
}
const replyOf = (customer: string) => conversation(customer).querySelector('textarea')!
const statusOf = (customer: string) => conversation(customer).querySelector('[role="status"]')!
const hidden = (customer: string) => (conversation(customer).getAttribute('style') ?? '').includes('display: none !important')

describe('the problem', () => {
  test('leaving the other conversations out loses the reply being written', async () => {
    const { data, desk1 } = await load()
    await show(<desk1.SupportDesk />)
    await type('Sorry to hear that. I will')
    await click('Jonas')
    await click('Amara')
    expect(screen.getByRole('textbox', { name: 'Reply' })).toHaveValue('')
    expect(data.live.open).toBe(1)
  })

  test('hiding them with hidden keeps the reply, and every connection stays open', async () => {
    const { data, desk2 } = await load()
    await show(<desk2.SupportDesk />)
    await type('Sorry to hear that. I will')
    await click('Jonas')
    await click('Amara')
    expect(replyOf('Amara')).toHaveValue('Sorry to hear that. I will')
    expect(data.live.open).toBe(3)
    await eventually(() => expect(statusOf('Mei')).toHaveTextContent('Mei is typing…'))
  })
})

describe('Activity', () => {
  test('hidden conversations start with no connection, and their outer element is not displayed', async () => {
    const { data, basic } = await load()
    await show(<basic.SupportDesk />)
    expect(data.live.open).toBe(1)
    expect(hidden('Amara')).toBe(false)
    expect(hidden('Jonas')).toBe(true)
    expect(hidden('Mei')).toBe(true)
  })

  test('switching keeps the reply, closes the old connection and opens the new one', async () => {
    const { data, basic } = await load()
    await show(<basic.SupportDesk />)
    await type('Sorry to hear that. I will')
    await click('Jonas')
    expect(data.live.open).toBe(1)
    expect(hidden('Amara')).toBe(true)
    expect(replyOf('Amara')).toHaveValue('Sorry to hear that. I will')
    await click('Amara')
    expect(screen.getByRole('textbox', { name: 'Reply' })).toHaveValue('Sorry to hear that. I will')
    expect(data.live.open).toBe(1)
  })

  test('a hidden conversation hears nothing: its connection is closed', async () => {
    const { basic } = await load()
    await show(<basic.SupportDesk />)
    await eventually(() => expect(statusOf('Amara')).toHaveTextContent('Amara is typing…'))
    await click('Jonas')
    expect(statusOf('Amara')).toHaveTextContent('')
    await eventually(() => expect(statusOf('Jonas')).toHaveTextContent('Jonas is typing…'))
    await wait(300)
    expect(statusOf('Amara')).toHaveTextContent('')
  })

  test('a hidden part that waits for data does not show the fallback of the boundary around it', async () => {
    const never = new Promise<string>(() => {})
    function Waits() { return <p>{use(never)}</p> }
    await show(<Suspense fallback={<p>Loading the desk…</p>}><p>The desk</p><Activity mode="hidden"><Waits /></Activity></Suspense>)
    expect(screen.getByText('The desk')).toBeVisible()
    expect(screen.queryByText('Loading the desk…')).toBe(null)
  })
})

describe('the recommended desk', () => {
  test('closing removes a conversation and its connection, and opens the first one left', async () => {
    const { data, desk } = await load()
    await show(<desk.SupportDesk />)
    await click('Close the conversation with Amara')
    expect(screen.queryByRole('region', { name: 'Conversation with Amara', hidden: true })).toBe(null)
    expect(hidden('Jonas')).toBe(false)
    expect(data.live.open).toBe(1)
    await click('Close the conversation with Jonas')
    await click('Close the conversation with Mei')
    expect(screen.getByText('No open conversations.')).toBeVisible()
    expect(data.live.open).toBe(0)
  })

  test('closing a hidden conversation keeps the one in view', async () => {
    const { desk } = await load()
    await show(<desk.SupportDesk />)
    await type('Hello')
    await click('Close the conversation with Mei')
    expect(screen.getByRole('textbox', { name: 'Reply' })).toHaveValue('Hello')
    expect(screen.getByRole('button', { name: 'Amara' })).toHaveAttribute('aria-current', 'true')
  })
})

describe('preparing the next conversation', () => {
  test('the next history starts loading only when the visible one has arrived', async () => {
    const { data, queue } = await load()
    await show(<queue.Queue />)
    expect(data.history.started).toEqual([1])
    expect(screen.getByRole('status')).toHaveTextContent('Loading the history…')
    await wait(100)
    expect(data.history.started).toEqual([1])
    await wait(400)
    expect(within(conversation('Amara')).getByText('Earlier: ticket 1 was opened.')).toBeVisible()
    expect(data.history.started).toEqual([1, 2])
  })

  test('taken before its history arrives, the next one shows its own loading message', async () => {
    const { data, queue } = await load()
    data.history.wait = 400
    await show(<queue.Queue />)
    await wait(450)
    expect(data.history.started).toEqual([1, 2])
    await click('Take the next conversation')
    expect(statusOf('Jonas')).toHaveTextContent('Loading the history…')
  })

  test('taken once it is ready, the next one shows its history at once, and the one after starts loading', async () => {
    const { data, queue } = await load()
    await show(<queue.Queue />)
    await wait(1000)
    await click('Take the next conversation')
    expect(within(conversation('Jonas')).getByText('Earlier: ticket 2 was opened.')).toBeVisible()
    expect(within(conversation('Jonas')).queryByRole('status')).toBe(null)
    expect(data.history.started).toEqual([1, 2, 3])
  })
})

test('the recap keeps the reply across tabs', async () => {
  const { recap } = await load()
  await show(<recap.SupportDesk />)
  await type('On its way')
  await click('Mei')
  await click('Amara')
  expect(screen.getByRole('textbox', { name: 'Reply' })).toHaveValue('On its way')
})

describe('mistakes', () => {
  test('a closed conversation kept hidden stays on the page with its state', async () => {
    const { closedWrong, closedRight } = await load()
    const wrong = await show(<closedWrong.SupportDesk />)
    await click('Jonas')
    await type('Your new address is')
    await click('Close the conversation with Jonas')
    expect(wrong.container.querySelectorAll('section')).toHaveLength(3)
    expect(replyOf('Jonas')).toHaveValue('Your new address is')
    wrong.unmount()

    const right = await show(<closedRight.SupportDesk />)
    await click('Jonas')
    await click('Close the conversation with Jonas')
    expect(right.container.querySelectorAll('section')).toHaveLength(2)
  })

  test('a timer that counts in an effect stops while hidden; one that keeps its start time does not', async () => {
    const { timerWrong, timerRight } = await load()
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] })
    let hide: (hidden: boolean) => void = () => {}
    function Tab({ children }: { children: ReactNode }) {
      const [isHidden, setHidden] = useState(false)
      hide = setHidden
      return <Activity mode={isHidden ? 'hidden' : 'visible'}>{children}</Activity>
    }
    async function onCall(timer: ReactNode) {
      const { unmount } = await show(<Tab>{timer}</Tab>)
      for (let i = 0; i < 3; i++) { vi.advanceTimersByTime(1000); await wait(10) }
      hide(true)
      await wait(30)
      vi.advanceTimersByTime(5000)
      await wait(10)
      hide(false)
      await wait(200) // the right timer catches up at the next frame, which comes late on a busy computer
      const text = screen.getByText(/On the call/).textContent
      unmount()
      return text
    }
    expect(await onCall(<timerWrong.CallTimer />)).toBe('On the call for 3 s')
    expect(await onCall(<timerRight.CallTimer />)).toBe('On the call for 8 s')
  })

  test('a greeting sent in an effect is sent again each time the tab is shown; sent in the event, once', async () => {
    const { data, joinedDesk, joinedRight } = await load()
    const wrong = await show(<joinedDesk.SupportDesk />)
    expect(data.sent).toEqual(['1: An agent has joined the conversation.'])
    await click('Jonas')
    await click('Amara')
    expect(data.sent).toEqual(['1: An agent has joined the conversation.', '2: An agent has joined the conversation.', '1: An agent has joined the conversation.'])
    wrong.unmount()

    data.sent.length = 0
    await show(<joinedRight.SupportDesk />)
    expect(data.sent).toEqual([])
    await click('Amara')
    await click('Jonas')
    await click('Amara')
    expect(data.sent).toEqual(['1: An agent has joined the conversation.', '2: An agent has joined the conversation.'])
  })
})

test('the question: a count kept by the hidden conversation stops counting', async () => {
  const { data, unread } = await load()
  const counts = new Map<number, number>()
  let switchTo: (id: number) => void = () => {}
  function Desk() {
    const [activeId, setActiveId] = useState(1)
    switchTo = setActiveId
    const typed1 = useCallback(() => counts.set(1, (counts.get(1) ?? 0) + 1), [])
    const typed2 = useCallback(() => counts.set(2, (counts.get(2) ?? 0) + 1), [])
    return (
      <>
        <Activity mode={activeId === 1 ? 'visible' : 'hidden'}><unread.Conversation thread={data.threads[0]!} onTyped={typed1} /></Activity>
        <Activity mode={activeId === 2 ? 'visible' : 'hidden'}><unread.Conversation thread={data.threads[1]!} onTyped={typed2} /></Activity>
      </>
    )
  }
  await show(<Desk />)
  await wait(350)
  expect(counts.get(1)).toBe(2)
  switchTo(2)
  await wait(450)
  expect(counts.get(1)).toBe(2)
  expect(counts.get(2)).toBe(2)
})
