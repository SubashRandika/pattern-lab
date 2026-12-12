import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App as Starter } from './samples/challenge/starter/app'
import { Kitchen } from './samples/kitchen'
import { Timer as ContextRight } from './samples/mistake-context-right'
import { Timer as ContextWrong } from './samples/mistake-context-wrong'
import { Tabs as LeavesRight } from './samples/mistake-leaves-right'
import { Tabs as LeavesWrong } from './samples/mistake-leaves-wrong'
import { List as MarkRight } from './samples/mistake-mark-right'
import { List as MarkWrong } from './samples/mistake-mark-wrong'
import { Page as MutateRight } from './samples/mistake-mutate-right'
import { Page as MutateWrong } from './samples/mistake-mutate-wrong'
import { Recipes as ShapeRight } from './samples/mistake-shape-right'
import { Recipes as ShapeWrong } from './samples/mistake-shape-wrong'
import { Picker as TellRight } from './samples/mistake-tell-right'
import { Picker as TellWrong } from './samples/mistake-tell-wrong'
import { Note } from './samples/note'
import { Page as Page1 } from './samples/page-1'
import { Page as Page2 } from './samples/page-2'
import { Page as Page3 } from './samples/page-3'
import { Dough } from './samples/portions'
import { Oven } from './samples/question-two'
import { Page as Recap } from './samples/recap'
import { Shop } from './samples/shopping'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => { takeRuns() })

const button = (name: string) => screen.getByRole('button', { name })
const click = (name: string) => fireEvent.click(button(name))
const type = (value: string, name?: string) => fireEvent.change(screen.getByRole('textbox', name ? { name } : undefined), { target: { value } })
const pressed = () => screen.queryAllByRole('button', { pressed: true }).map((b) => b.textContent)

describe('the problem', () => {
  test('1: the details never hear of the choice', () => {
    render(<Page1 />)
    click('Bread')
    expect(pressed()).toEqual(['Bread'])
    expect(screen.getByText('Choose a recipe')).toBeVisible()
  })
  test('2: two owners disagree', () => {
    render(<Page2 />)
    click('Next recipe')
    expect(pressed()).toEqual(['Soup'])
    expect(screen.getByText('Bread takes 90 minutes')).toBeVisible()
  })
  test('3: with everything at the top, they agree, and the newsletter runs the whole page', () => {
    render(<Page3 />)
    click('Bread')
    expect(screen.getByText('Bread takes 90 minutes')).toBeVisible()
    takeRuns()
    type('a', 'Email')
    expect(takeRuns()).toEqual(['Page', 'List', 'Details', 'Newsletter'])
  })
})

describe('implementations', () => {
  test('a tip keeps its own state', () => {
    render(<Note />)
    click('Tip')
    expect(screen.getByText(/rest for an hour/)).toBeVisible()
  })
  test('choosing a recipe does not run the kitchen or the tip', () => {
    render(<Kitchen />)
    takeRuns()
    click('Soup')
    expect(takeRuns()).toEqual(['Page', 'List', 'Details'])
    expect(screen.getByText('Soup takes 30 minutes')).toBeVisible()
  })
  test('portions change the flour', () => {
    render(<Dough />)
    click('For 4')
    expect(screen.getByText('Flour: 400 g')).toBeVisible()
    expect(pressed()).toEqual(['For 4'])
  })
  test('the header, the shelf and the button share one list', () => {
    render(<Shop />)
    expect(button('Empty the list')).toBeDisabled()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Salt' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Yeast' }))
    expect(screen.getByText('On your list: 2')).toBeVisible()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Salt' }))
    expect(screen.getByText('On your list: 1')).toBeVisible()
    click('Empty the list')
    expect(screen.getByRole('checkbox', { name: 'Yeast' })).not.toBeChecked()
  })
  test('the recap works', () => {
    render(<Recap />)
    click('Bread')
    expect(screen.getByText('Bread', { selector: 'p' })).toBeVisible()
    expect(pressed()).toEqual(['Bread'])
  })
  test('the challenge starts with fields that do not know each other', () => {
    render(<Starter />)
    type('10', 'Euro')
    expect(screen.getByRole('textbox', { name: 'Rupees' })).toHaveValue('')
    click('Clear')
    expect(screen.getByRole('textbox', { name: 'Euro' })).toHaveValue('10')
  })
})

describe('mistakes', () => {
  test('an effect reports a choice that nobody made, and the handler does not', () => {
    const choose = vi.fn()
    const { unmount } = render(<TellWrong onChoose={choose} />)
    expect(choose.mock.calls).toEqual([['Monday']])
    unmount()
    choose.mockClear()
    render(<TellRight day="Monday" onChoose={choose} />)
    expect(choose).not.toHaveBeenCalled()
    click('Friday')
    expect(choose.mock.calls).toEqual([['Friday']])
  })
  test.each([['changing the object of the parent shows nothing', MutateWrong, 'All recipes'], ['asking the owner works', MutateRight, 'Only vegan recipes']])('%s', (_, Page, text) => {
    render(<Page />)
    click('Vegan')
    expect(screen.getByText(text)).toBeVisible()
  })
  test.each([['in the tab, the review is lost', LeavesWrong, ''], ['around the tabs, it is kept', LeavesRight, 'Lovely']])('%s', (_, Tabs, kept) => {
    render(<Tabs />)
    type('Lovely')
    click('Recipe')
    expect(screen.queryByRole('textbox')).toBeNull()
    click('Review')
    expect(screen.getByRole('textbox')).toHaveValue(kept)
  })
  test.each([['a button that changes the state itself forgets the rest', ShapeWrong, 'Seen: nothing'], ['the owner knows what belongs to it', ShapeRight, 'Seen: Soup']])('%s', (_, Recipes, text) => {
    render(<Recipes />)
    click('Soup')
    expect(screen.getByText(text)).toBeVisible()
  })
  test.each([['with a context', ContextWrong], ['with props', ContextRight]])('the timer works %s', (_, Timer) => {
    render(<Timer />)
    click('5 minutes more')
    expect(screen.getByText('15 minutes')).toBeVisible()
  })
  test.each([['bold letters tell a screen reader nothing', MarkWrong, 0], ['aria-pressed does', MarkRight, 1]])('%s', (_, List, marked) => {
    function Page() { const [chosen, setChosen] = useState('Soup'); return <List chosen={chosen} onChoose={setChosen} /> }
    render(<Page />)
    expect(button('Soup')).toHaveStyle({ fontWeight: 700 })
    expect(pressed()).toHaveLength(marked)
  })
})

test('the question is right: what leaves the page forgets', () => {
  render(<Oven />)
  click('Trays 0')
  click('Cakes 0')
  click('Switch off')
  click('Switch on')
  expect(button('Trays 1')).toBeVisible()
  expect(button('Cakes 0')).toBeVisible()
})
