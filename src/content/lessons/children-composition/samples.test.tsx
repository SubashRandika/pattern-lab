import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Card as Card1 } from './samples/card-1'
import { Card as Card2 } from './samples/card-2'
import { Card as Card3 } from './samples/card-3'
import { Card as Card4 } from './samples/card-4'
import { App as Actions } from './samples/card-actions'
import { App as Children } from './samples/card-children'
import { App as Typed } from './samples/card-typed'
import { App as Starter } from './samples/challenge/starter/app'
import { Confirm } from './samples/dialog'
import { App as Page } from './samples/layout'
import { Project as ButtonRight } from './samples/mistake-button-right'
import { Project as ButtonWrong } from './samples/mistake-button-wrong'
import { App as DrillRight } from './samples/mistake-drill-right'
import { App as DrillWrong } from './samples/mistake-drill-wrong'
import { Page as InsideRight } from './samples/mistake-inside-right'
import { Page as InsideWrong } from './samples/mistake-inside-wrong'
import * as PriceRight from './samples/mistake-price-right'
import * as PriceWrong from './samples/mistake-price-wrong'
import { Welcome as ShowRight } from './samples/mistake-show-right'
import { Welcome as ShowWrong } from './samples/mistake-show-wrong'
import { Page as StateRight } from './samples/mistake-state-right'
import { Page as StateWrong } from './samples/mistake-state-wrong'
import { App as Recap } from './samples/recap'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
beforeEach(() => { takeRuns() })

describe('the problem', () => {
  test.each([['1', Card1], ['2', Card2], ['3', Card3], ['4', Card4]])('card %s shows a title and a text', (_, Card) => {
    render(<Card title="Plan" text="Free" />)
    expect(screen.getByRole('heading', { name: 'Plan' })).toBeVisible()
    expect(screen.getByText('Free')).toBeVisible()
  })
  test('a link address without a link text does nothing', () => {
    render(<Card2 title="Plan" text="Free" linkHref="/plans" />)
    expect(screen.queryByRole('link')).toBeNull()
  })
  test('the last card can put its button first', () => {
    const { container } = render(<Card4 title="Team" items={['Ada']} buttonText="Invite" buttonFirst />)
    expect([...container.querySelector('section')!.children].map((el) => el.tagName)).toEqual(['H2', 'BUTTON', 'UL'])
  })
  test('the challenge starts from a working page', () => {
    render(<Starter />)
    expect(screen.getByRole('textbox', { name: 'Your name' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Upgrade' })).toBeVisible()
  })
})

describe('implementations', () => {
  test('one card holds two kinds of content', () => {
    render(<Children />)
    expect(screen.getByRole('link', { name: 'Compare plans' })).toBeVisible()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
  test('a second gap sits next to the title', () => {
    render(<Actions />)
    expect(screen.getByRole('button', { name: 'Invite' }).parentElement).toContainElement(screen.getByRole('heading', { name: 'Team' }))
  })
  test('the typed card has a name and takes the props of a section', () => {
    render(<Typed />)
    expect(screen.getByRole('region', { name: 'Team' })).toHaveClass('wide')
  })
  test('the layout opens and closes its menu without running the content', async () => {
    render(<Page />)
    takeRuns()
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    expect(takeRuns()).toEqual(['Layout'])
    expect(screen.queryByRole('link')).toBeNull()
    expect(screen.getByText('Ada’s account')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Hello, Ada' })).toBeVisible()
  })
  test('the dialog holds any question', async () => {
    const confirm = vi.fn()
    render(<Confirm title="Delete files" onConfirm={confirm} onCancel={() => {}}><ul><li>a.txt</li></ul></Confirm>)
    await userEvent.click(within(screen.getByRole('dialog', { name: 'Delete files' })).getByRole('button', { name: 'Confirm' }))
    expect(confirm).toHaveBeenCalledOnce()
    expect(screen.getByText('a.txt')).toBeVisible()
  })
})

describe('mistakes', () => {
  test('content is made even when it is not shown', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<ShowWrong user={null} />)).toThrow(/null/)
    expect(render(<ShowRight user={null} />).container).toBeEmptyDOMElement()
    render(<ShowRight user={{ name: 'Ada' }} />)
    expect(screen.getByText('Hello, Ada')).toBeVisible()
  })
  test('content read as a number breaks', () => {
    expect(render(PriceWrong.prices).container).toHaveTextContent('€12.50 €NaN')
    expect(render(PriceRight.prices).container).toHaveTextContent('€12.50 €12.50 each')
  })
  test.each([['inside the page loses the text', InsideWrong, ''], ['outside the page keeps it', InsideRight, 'Ada']])('a wrapper made %s', async (_, Form, kept) => {
    render(<Form />)
    await userEvent.type(screen.getByRole('textbox'), 'Ada')
    await userEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button', { name: 'Saved' })).toBeVisible()
    expect(screen.getByRole('textbox')).toHaveValue(kept)
  })
  test.each([['in the page runs the chart again', StateWrong, true], ['in the wrapper does not', StateRight, false]])('state %s', async (_, Resize, again) => {
    render(<Resize />)
    takeRuns()
    await userEvent.click(screen.getByRole('button'))
    expect(takeRuns().includes('Chart')).toBe(again)
  })
  test('both ways show the avatar', () => {
    render(<><DrillWrong /><DrillRight /></>)
    expect(screen.getAllByText('Ada')).toHaveLength(2)
  })
  test.each([['inside a button also opens the project', ButtonWrong, 1], ['next to it does not', ButtonRight, 0]])('a delete button %s', async (_, Project, opened) => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const open = vi.fn()
    const remove = vi.fn()
    render(<Project onOpen={open} onDelete={remove} />)
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(remove).toHaveBeenCalledOnce()
    expect(open).toHaveBeenCalledTimes(opened)
    expect(error.mock.calls.length > 0).toBe(opened === 1)
    error.mockRestore()
  })
})

test('when the page runs again, so does the content', () => {
  const { rerender } = render(<Recap />)
  takeRuns()
  rerender(<Recap />)
  expect(takeRuns()).toEqual(['App', 'Card', 'Members'])
})
