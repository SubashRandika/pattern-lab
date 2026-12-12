import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import * as Accessible from './samples/accessible-tabs'
import * as Context from './samples/context-tabs'
import { SignUp } from './samples/field'
import * as One from './samples/inbox-1'
import * as Three from './samples/inbox-3'
import * as Four from './samples/inbox-4'
import * as Composed from './samples/inbox-composed'
import * as CloneRight from './samples/mistake-clone-right'
import * as CloneWrong from './samples/mistake-clone-wrong'
import * as ContextRight from './samples/mistake-context-right'
import * as ContextWrong from './samples/mistake-context-wrong'
import * as PriceRight from './samples/mistake-price-right'
import * as PriceWrong from './samples/mistake-price-wrong'
import { DeleteProject } from './samples/radix-dialog'
import * as Recap from './samples/recap'
import { Tab } from './samples/tabs'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const tab = (name: string | RegExp) => screen.getByRole('tab', { name })
const isSelected = (name: string | RegExp) => tab(name).getAttribute('aria-selected') === 'true'

describe('the problem', () => {
  test('the first version works', () => {
    render(<One.Inbox />)
    fireEvent.click(tab('All mail'))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Every message')
  })
  test('renderLabel makes icons and badges vanish', () => {
    const { unmount } = render(<Three.Inbox />)
    expect(tab(/Unread/)).toHaveTextContent('● Unread (2)')
    unmount()
    render(<Four.Inbox />)
    expect(tab(/Unread/)).toHaveTextContent(/^Unread$/)
  })
  test('the composed version does everything that was asked', () => {
    render(<Composed.Inbox />)
    expect(tab(/Unread/)).toHaveTextContent('● Unread (2)')
    expect(screen.getByRole('link', { name: 'Settings' })).toBeVisible()
    expect(screen.getByRole('tabpanel').compareDocumentPosition(screen.getByRole('tablist'))).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    fireEvent.click(tab('All mail'))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Every message')
  })
})

describe('implementations', () => {
  test('a default context value hides a misplaced tab', () => {
    expect(() => render(<Context.Tab id="a">A</Context.Tab>)).not.toThrow()
  })
  test('the typed version reports it', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Tab id="a">A</Tab>)).toThrow('Tab and Panel must be inside Tabs')
  })
  test('the accessible version works by keyboard and connects tabs to panels', async () => {
    const { Panel, Tab, TabList, Tabs } = Accessible
    render(<Tabs start="a"><TabList label="Example"><Tab id="a">A</Tab><Tab id="b">B</Tab><Tab id="c">C</Tab></TabList><Panel id="a">Panel A</Panel><Panel id="b">Panel B</Panel><Panel id="c">Panel C</Panel></Tabs>)
    await userEvent.tab()
    expect(tab('A')).toHaveFocus()
    for (const [key, name] of [['ArrowRight', 'B'], ['End', 'C'], ['ArrowRight', 'A'], ['ArrowLeft', 'C'], ['Home', 'A']] as const) {
      await userEvent.keyboard(`{${key}}`)
      expect(tab(name), key).toHaveFocus()
      expect(isSelected(name)).toBe(true)
    }
    expect(screen.getByRole('tabpanel', { name: 'A' })).toBeVisible()
    expect(screen.getByText('Panel B')).not.toBeVisible()
    expect(tab('B').getAttribute('aria-controls')).toBe(screen.getByText('Panel B').id)
    await userEvent.tab()
    expect(screen.getByRole('tabpanel')).toHaveFocus()
  })
  test('a field connects its label and error, in any order', () => {
    render(<SignUp />)
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAccessibleDescription('Enter a valid email address.')
    expect(screen.getByRole('textbox')).toBeInvalid()
  })
  test('the dialog example works', async () => {
    render(<DeleteProject onDelete={() => {}} />)
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }))
    expect(screen.getByRole('dialog', { name: 'Delete this project?' })).toBeVisible()
  })
})

describe('mistakes', () => {
  test('cloneElement breaks when a tab is wrapped, and context does not', () => {
    const { unmount } = render(<CloneWrong.Plans />)
    fireEvent.click(tab('Reports'))
    expect(isSelected('Reports')).toBe(false)
    unmount()
    render(<CloneRight.Plans />)
    fireEvent.click(tab('Reports'))
    expect(isSelected('Reports')).toBe(true)
  })
  test.each([['one context', ContextWrong, true], ['two contexts', ContextRight, false]])('with %s, pointer movement makes tabs render: %s', (_, { Tab, Tabs }, renders) => {
    render(<Tabs start="a"><Tab id="a" /></Tabs>)
    takeRuns()
    fireEvent.pointerMove(tab('a'), { clientX: 40 })
    const runs = takeRuns()
    expect(runs).toContain('Tabs')
    expect(runs.includes('Tab')).toBe(renders)
  })
  test('both prices show the same thing', () => {
    render(<><p>{PriceWrong.total}</p><p>{PriceRight.total}</p></>)
    expect(screen.getAllByText((_, el) => el?.tagName === 'P' && el.textContent === '20.00 USD')).toHaveLength(2)
  })
})

test('the recap works: one panel at a time, and an error outside Tabs', () => {
  render(<Recap.Tabs start="a"><Recap.Tab id="a">A</Recap.Tab><Recap.Tab id="b">B</Recap.Tab><Recap.Panel id="a">First</Recap.Panel><Recap.Panel id="b">Second</Recap.Panel></Recap.Tabs>)
  fireEvent.click(screen.getByRole('button', { name: 'B' }))
  expect(screen.getByRole('button', { name: 'B', pressed: true })).toBeVisible()
  expect(screen.getByText('Second')).toBeVisible()
  expect(screen.queryByText('First')).toBeNull()
  vi.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => render(<Recap.Tab id="a">A</Recap.Tab>)).toThrow('inside Tabs')
})
