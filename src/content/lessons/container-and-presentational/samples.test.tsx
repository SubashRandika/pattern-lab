import { act, fireEvent, render, screen } from '@testing-library/react'
import type { ComponentType } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { BinCard } from './samples/bin-card'
import { BinList } from './samples/bin-list'
import { getBins, report } from './samples/bins'
import { BinListContainer as Old } from './samples/container-1'
import { BinListContainer as Bridge } from './samples/container-2'
import { EntranceSign } from './samples/entrance-sign'
import { BinLevel as LevelRight } from './samples/mistake-reads-right'
import { BinLevel as LevelWrong } from './samples/mistake-reads-wrong'
import { OpeningHours } from './samples/mistake-rule-right'
import { OpeningHoursContainer } from './samples/mistake-rule-wrong'
import { SortingRule } from './samples/mistake-state-right'
import { SortingRuleContainer } from './samples/mistake-state-wrong'
import { BinList as Passage } from './samples/passage'
import { HallPage } from './samples/question-page'
import { FullWarning } from './samples/question-spot'
import { BinList as Recap } from './samples/recap'
import { EntranceSignContainer } from './samples/sign-copy'

const text = () => document.body.textContent
beforeEach(() => { report('Glass', 70); report('Paper', 95) })
afterEach(() => vi.restoreAllMocks())

describe.each<[string, ComponentType]>([['the old container', Old], ['the container with the hook', Bridge], ['the list with the hook', BinList]])('%s', (_, List) => {
  test('shows every bin with its day, and follows a report', () => {
    const { unmount } = render(<List />)
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Glass70% fullEmptied on Monday', 'PaperFull. Please ask us.Emptied on Friday'])
    act(() => report('Glass', 71))
    expect(text()).toContain('71% full')
    const errors = vi.spyOn(console, 'error')
    unmount()
    act(() => report('Glass', 72))
    expect(errors).not.toHaveBeenCalled()
  })
})

test('a container that hands on two props loses the third, and nothing complains', () => {
  const errors = vi.spyOn(console, 'error')
  render(<Passage bins={getBins()} />)
  expect(text()).toContain('70% full')
  expect(text()).not.toContain('Emptied')
  expect(errors).not.toHaveBeenCalled()
})

test('the copied container stays at the first answer, and the hook follows', () => {
  render(<><EntranceSignContainer /><EntranceSign /></>)
  act(() => report('Glass', 95))
  act(() => report('Paper', 10))
  expect(screen.getAllByText(/You can bring/).map((sign) => sign.textContent)).toEqual(['You can bring: Glass', 'You can bring: Paper'])
})

test('the recap follows a report', () => {
  render(<Recap />)
  act(() => report('Paper', 5))
  expect(text()).toBe('Glass: 70%Paper: 5%')
})

describe('mistakes', () => {
  test('a container that hands everything on changes nothing on the page', () => {
    const wrong = render(<OpeningHoursContainer from="8" to="17" />).container.innerHTML
    expect(render(<OpeningHours from="8" to="17" />).container.innerHTML).toBe(wrong)
  })
  test('a part that reads the data shows no bin of your choice', () => {
    const { container, unmount } = render(<LevelWrong kind="Metal" />)
    expect(container).toBeEmptyDOMElement()
    unmount()
    render(<LevelRight kind="Metal" full={100} />)
    expect(screen.getByRole('meter', { name: 'Metal' })).toHaveAttribute('value', '100')
  })
  test.each<[string, ComponentType<{ text: string }>]>([['wrong', SortingRuleContainer], ['right', SortingRule]])('the rule opens alone: %s', (_, Rule) => {
    render(<><Rule text="No lids" /><Rule text="No boxes" /></>)
    fireEvent.click(screen.getAllByRole('button')[0]!)
    expect(screen.queryByText('No lids')).toBeVisible()
    expect(screen.queryByText('No boxes')).toBeNull()
  })
})

describe('questions', () => {
  test('one report changes the sign and the list', () => {
    render(<HallPage />)
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByText(/You can bring/).textContent).toBe('You can bring: Glass, Paper')
    expect(screen.getByText('0% full')).toBeVisible()
  })
  test('the warning reads the bins, so it misses a report', () => {
    render(<FullWarning kind="Glass" limit={90} onCall={() => {}} />)
    act(() => report('Glass', 95))
    expect(screen.queryByRole('button')).toBeNull()
  })
})

test('the card needs no data source', () => {
  render(<BinCard kind="Cork" full={100} />)
  expect(text()).toBe('CorkFull. Please ask us.')
})
