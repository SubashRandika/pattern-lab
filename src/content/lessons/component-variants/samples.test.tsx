import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Button } from './samples/button'
import { Button as Button1, Page as Page1 } from './samples/button-1'
import { Page as Page2 } from './samples/button-2'
import { buttonClass, looks } from './samples/button-class'
import { Page as TonePage } from './samples/button-tone'
import { Button as TypedButton, Page as TypedPage } from './samples/button-typed'
import { Heading } from './samples/heading'
import { MachineTag as ColourRight } from './samples/mistake-colour-right'
import { MachineTag as ColourWrong } from './samples/mistake-colour-wrong'
import { Checkout as EveryRight } from './samples/mistake-every-page-right'
import { Checkout as EveryWrong } from './samples/mistake-every-page-wrong'
import { Button as HtmlRight } from './samples/mistake-html-right'
import { Button as HtmlWrong } from './samples/mistake-html-wrong'
import { MachineTag as PiecesRight } from './samples/mistake-pieces-right'
import { MachineTag as PiecesWrong } from './samples/mistake-pieces-wrong'
import { Notice } from './samples/notice'
import { PriceLink } from './samples/price-link'
import { Page as DefaultQuestion } from './samples/question-default'
import { Page as OrderQuestion } from './samples/question-order'
import { MachineTag as SpotQuestion } from './samples/question-spot'
import { Button as RecapButton } from './samples/recap'
import { styles } from './samples/styles'

const button = () => screen.getByRole('button')

describe('yes-or-no props', () => {
  test('1: two of them get along', () => {
    render(<Page1 />)
    expect(button().className).toBe('button tone-main size-medium')
  })
  test('2: a button that is both looks harmless, because the last condition wins', () => {
    render(<Page2 />)
    expect(button()).toHaveTextContent('Stop machine 4')
    expect(button().className).toBe('button tone-main size-medium')
  })
  test('the class of the page replaces the look of the first button', () => {
    render(<Button1 className="below">Start</Button1>)
    expect(button().className).toBe('below')
  })
})

describe('one prop for each question', () => {
  test('a named answer gives one class', () => {
    render(<TonePage />)
    expect(button().className).toBe('button tone-danger')
  })
  test('defaults, the combination and the class of the page', () => {
    expect(buttonClass()).toBe('button tone-plain size-medium')
    expect(buttonClass({ tone: undefined, size: undefined })).toBe('button tone-plain size-medium')
    expect(buttonClass({ tone: 'danger' })).toBe('button tone-danger size-medium')
    expect(buttonClass({ size: 'small' })).toBe('button tone-plain size-small')
    expect(buttonClass({ tone: 'danger', size: 'small', className: 'below' })).toBe('button tone-danger size-small stands-apart below')
  })
  test('an answer that the table does not know gives no class and no error, and null is not the default', () => {
    // @ts-expect-error: TypeScript refuses both.
    expect(buttonClass({ tone: 'dangr' })).toBe('button size-medium')
    // @ts-expect-error: a default stands in for undefined only.
    expect(buttonClass({ tone: null })).toBe('button size-medium')
  })
  test('every class in the table is in the styles', () => {
    for (const name of Object.values(looks).flatMap((answers) => Object.values(answers))) expect(styles).toContain(`.${name} {`)
  })
  test('the button hands on everything else, and a ref', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Button ref={ref} type="submit" disabled title="Start">Go</Button>)
    expect(ref.current).toBe(button())
    expect(button().outerHTML).toBe('<button type="submit" disabled="" title="Start" class="button tone-plain size-medium">Go</button>')
  })
  test('a link can wear the same look', () => {
    render(<PriceLink />)
    expect(screen.getByRole('link').className).toBe('button tone-main size-small')
  })
  test('a button with a symbol needs a label', () => {
    render(<TypedPage />)
    expect(screen.getByRole('button', { name: 'Stop machine 4' }).className).toBe('button size-symbol')
    // @ts-expect-error: a symbol without a label.
    void (<TypedButton size="symbol">■</TypedButton>)
    // @ts-expect-error: a label where the text says it already.
    void (<TypedButton size="small" label="Stop">Stop</TypedButton>)
  })
  test('the recap', () => {
    render(<RecapButton tone="main" className="below">Go</RecapButton>)
    expect(button().className).toBe('button tone-main size-medium below')
  })
})

describe('applications', () => {
  test('a tone brings a word and a role', () => {
    render(<><Notice>New prices on Monday.</Notice><Notice tone="problem">The door is stuck.</Notice></>)
    expect(screen.getByRole('alert')).toHaveTextContent('Problem: The door is stuck.')
    expect(screen.getByText(/New prices/)).toHaveTextContent('Good to know: New prices on Monday.')
  })
  test('level and size are two questions', () => {
    render(<Heading level={2} size="small">Dryers</Heading>)
    expect(screen.getByRole('heading', { level: 2 })).toHaveClass('heading-small')
  })
})

describe('mistakes', () => {
  test('pieces: a state without a rule has no look, and nobody says so', () => {
    const machine = { name: 'Machine 4', state: 'blocked' } as const
    const { unmount } = render(<PiecesWrong machine={machine} />)
    expect(screen.getByText('Machine 4: blocked')).toHaveClass('tone-blocked')
    expect(styles).not.toContain('tone-blocked')
    unmount()
    render(<PiecesRight machine={machine} />)
    expect(screen.getByText('Machine 4: blocked')).toHaveClass('tone-danger')
  })
  test('choices in the HTML: one silently, one with a warning', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { unmount } = render(<HtmlWrong tone="danger">Stop</HtmlWrong>)
    expect(button()).toHaveAttribute('tone', 'danger')
    expect(error).not.toHaveBeenCalled()
    unmount()
    const wide = render(<HtmlWrong isWide>Stop</HtmlWrong>)
    expect(error.mock.calls.flat().join(' ')).toContain('React does not recognize the `%s` prop on a DOM element')
    wide.unmount()
    error.mockClear()
    render(<HtmlRight tone="danger" isWide>Stop</HtmlRight>)
    expect(button().outerHTML).toBe('<button type="button" class="button tone-danger wide">Stop</button>')
    expect(error).not.toHaveBeenCalled()
  })
  test('a tone for every page, or a place for the button', () => {
    const { unmount } = render(<EveryWrong />)
    expect(button()).toHaveClass('tone-main', 'at-the-bottom')
    unmount()
    render(<EveryRight />)
    expect(button().className).toBe('button tone-main size-medium')
    expect(button().parentElement).toHaveClass('at-the-bottom')
  })
  test('colour alone: both tags read the same', () => {
    const { container, unmount } = render(<><ColourWrong name="Machine 4" state="free" /><ColourWrong name="Machine 4" state="broken" /></>)
    expect(container.textContent).toBe('Machine 4Machine 4')
    unmount()
    render(<ColourRight name="Machine 4" state="broken" />)
    expect(screen.getByText('Machine 4: out of order')).toBeInTheDocument()
  })
})

describe('questions', () => {
  test('the order in className changes nothing', () => {
    render(<OrderQuestion />)
    const [one, two] = [1, 2].map((n) => getComputedStyle(screen.getByText(`Machine ${n}`)).color)
    expect([one, two]).toEqual(['rgb(255, 0, 0)', 'rgb(255, 0, 0)'])
  })
  test('a tone that is undefined is plain', () => {
    render(<DefaultQuestion />)
    expect(button().className).toBe('button tone-plain size-medium')
  })
  test('kept in state, the look of the first state stays', () => {
    const { rerender } = render(<SpotQuestion name="Machine 4" state="washing" />)
    rerender(<SpotQuestion name="Machine 4" state="ready" />)
    expect(screen.getByText('Machine 4: ready')).toHaveClass('tone-busy')
  })
})
