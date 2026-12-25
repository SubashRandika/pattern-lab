import { fireEvent, render, screen } from '@testing-library/react'
import { useEffect } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { density, ShowTable } from './samples/density'
import { Page as Desk1 } from './samples/desk-1'
import { Page as Desk2 } from './samples/desk-2'
import { DeskPage } from './samples/desk-page'
import { houses, TicketDesk } from './samples/houses'
import * as contextRight from './samples/mistake-context-right'
import * as contextWrong from './samples/mistake-context-wrong'
import { Page as FieldRight } from './samples/mistake-field-right'
import { Page as FieldWrong } from './samples/mistake-field-wrong'
import { Page as NamesRight } from './samples/mistake-names-right'
import { Page as NamesWrong } from './samples/mistake-names-wrong'
import { Page as OnceRight } from './samples/mistake-once-right'
import { Page as OnceWrong } from './samples/mistake-once-wrong'
import { FoyerScreen as PortalRight } from './samples/mistake-portal-right'
import { FoyerScreen as PortalWrong } from './samples/mistake-portal-wrong'
import { Page as InheritQuestion } from './samples/question-inherit'
import { Page as MisspeltQuestion } from './samples/question-misspelt'
import { ThemePicker as SpotQuestion } from './samples/question-spot'
import { ThemeButton, tokens as recapTokens } from './samples/recap'
import { Page as Sets } from './samples/sets'
import { SkyMap } from './samples/sky-map'
import { styles } from './samples/styles'
import { ThemePicker } from './samples/theme-picker'
import { tokens } from './samples/tokens'
import { Title, token, tokens as typedTokens } from './samples/typed-tokens'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const white = 'rgb(255, 255, 255)', black = 'rgb(11, 13, 18)', ink = 'rgb(21, 24, 30)', pink = 'rgb(242, 184, 174)', blue = 'rgb(31, 95, 214)'
const look = (element: Element) => { const { color, backgroundColor } = getComputedStyle(element); return [color, backgroundColor] }
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const html = document.documentElement

afterEach(() => { delete html.dataset.theme })

/** The contrast of two colours, such as #1f5fd6, as WCAG defines it. */
function contrast(...colours: [string, string]) {
  const [a, b] = colours.map((hex) => {
    const [r, g, blue] = [1, 3, 5].map((at) => { const c = parseInt(hex.slice(at, at + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 })
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * blue! + 0.05
  })
  return Math.max(a! / b!, b! / a!)
}

describe('colours in the components', () => {
  test('1: a white desk with a white menu', () => {
    render(<Desk1 />)
    expect(look(screen.getByRole('list'))).toEqual([ink, white])
  })
  test('2: the panel is dark, and the menu and the button are as before', () => {
    render(<Desk2 />)
    expect(look(screen.getByRole('heading').parentElement!)).toEqual([pink, black])
    expect(look(screen.getByRole('list'))).toEqual([ink, white])
    expect(look(screen.getByRole('button'))).toEqual([white, blue])
  })
})

describe('tokens', () => {
  test('one attribute gives the names other values', () => {
    render(<Sets />)
    const panel = screen.getByRole('heading').parentElement!
    expect(look(panel)).toEqual([ink, white])
    click('Dark')
    expect(look(panel)).toEqual([pink, black])
  })
  test('the desk: the choice reaches the panel, the field and the menu, and not the foyer', () => {
    render(<DeskPage />)
    expect(html.dataset.theme).toBe('system')
    click('Lamps')
    const menu = screen.getByRole('group', { name: 'Lamps' }), foyer = screen.getByText('Next show: 20:00').parentElement!
    expect(menu.parentElement).toBe(document.body)
    expect(look(menu)).toEqual([ink, white])
    fireEvent.click(screen.getByRole('radio', { name: 'Dark' }))
    expect(look(document.body)).toEqual([pink, black])
    expect(look(menu)).toEqual([pink, black])
    expect(look(screen.getByRole('button', { name: 'Start the show' }))).toEqual([black, pink])
    expect(getComputedStyle(screen.getByRole('textbox')).colorScheme).toBe('dark')
    expect(look(foyer)).toEqual([ink, white])
    fireEvent.click(screen.getByRole('radio', { name: 'As the computer' }))
    expect(look(document.body)).toEqual([ink, white])
  })
  test('no colour stands outside the tokens', () => expect(styles).not.toMatch(/#[0-9a-f]{3}|rgb/i))
  test('every pair can be read in both themes', () => {
    const value = Object.fromEntries([...tokens.matchAll(/--([\w-]+): light-dark\((#\w+), (#\w+)\)/g)].map(([, name, ...both]) => [name, both]))
    expect(Object.keys(value)).toEqual(['page', 'text', 'line', 'action', 'on-action'])
    for (const theme of [0, 1]) {
      const pair = (a: string, b: string) => contrast(value[a]![theme]!, value[b]![theme]!)
      expect(pair('text', 'page')).toBeGreaterThanOrEqual(4.5)
      expect(pair('on-action', 'action')).toBeGreaterThanOrEqual(4.5)
      expect(pair('line', 'page')).toBeGreaterThanOrEqual(3)
    }
  })
  test('a token made from another one follows when both values stand in light-dark', () => {
    render(<div data-theme="dark"><style>{tokens + ':root { --button: var(--action) }'}</style><p style={{ color: 'var(--button)' }}>Start</p></div>)
    expect(getComputedStyle(screen.getByText('Start')).color).toBe(pink)
  })
  test('with types: a missing value and an unknown name are errors, and the result works', () => {
    render(<div data-theme="light"><style>{typedTokens}</style><Title /></div>)
    expect(typedTokens).toContain('--text: light-dark(#15181e, #f2b8ae); --action')
    expect(getComputedStyle(screen.getByRole('heading')).color).toBe(ink)
    // @ts-expect-error: there is no such token.
    expect(token('txet')).toBe('var(--txet)')
  })
  test('the recap', () => {
    render(<><style>{recapTokens}</style><ThemeButton /></>)
    expect(look(document.body)).toEqual([ink, white])
    click('Dark')
    expect(look(document.body)).toEqual([pink, black])
  })
})

describe('a drawing on a canvas', () => {
  /** jsdom draws nothing, so this keeps the colour that the pen gets. */
  function pens() {
    const colours: string[] = []
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ clearRect() {}, fillRect() {}, set fillStyle(colour: string) { colours.push(colour) } } as unknown as RenderingContext)
    return colours
  }
  test('it draws again when the theme changes, with a finished colour', async () => {
    const colours = pens(), { Page } = await import('./samples/sky-map')
    render(<><style>{tokens}</style><Page /></>)
    click('Dark')
    expect(colours).toEqual([ink, pink])
    expect(getComputedStyle(screen.getByRole('img')).getPropertyValue('--text')).toBe('light-dark(#15181e, #f2b8ae)')
  })
  test('an attribute that a parent writes in an Effect comes too late', () => {
    const colours = pens()
    function Late({ theme }: { theme: string }) {
      useEffect(() => { html.dataset.theme = theme }, [theme])
      return <SkyMap theme={theme} />
    }
    const { rerender } = render(<><style>{tokens}</style><Late theme="light" /></>)
    rerender(<><style>{tokens}</style><Late theme="dark" /></>)
    expect(colours).toEqual([ink, ink])
  })
})

describe('applications', () => {
  test('a house and its colours', () => {
    render(<><style>{houses}</style><TicketDesk house="harbour" /><TicketDesk house="hill" /></>)
    const [harbour, hill] = screen.getAllByRole('button').map((b) => getComputedStyle(b))
    expect([harbour!.backgroundColor, harbour!.borderRadius]).toEqual(['rgb(10, 107, 77)', '20px'])
    expect([hill!.backgroundColor, hill!.borderRadius]).toEqual([blue, '4px'])
  })
  test('a compact table', () => {
    render(<><style>{density}</style><ShowTable density="compact" /><ShowTable /></>)
    const cells = screen.getAllByRole('cell', { name: '18:00' }).map((cell) => getComputedStyle(cell).paddingTop)
    expect(cells).toEqual(['2px', '12px'])
  })
})

describe('mistakes', () => {
  test('a name for the colour: in the dark, the writing on the button turns black as well', () => {
    const { unmount } = render(<NamesWrong theme="dark" />)
    expect(look(screen.getByRole('button'))).toEqual([black, blue])
    expect(contrast('#0b0d12', '#1f5fd6')).toBeLessThan(4.5)
    unmount()
    render(<NamesRight theme="dark" />)
    expect(look(screen.getByRole('button'))).toEqual([white, blue])
    expect(contrast('#ffffff', '#1f5fd6')).toBeGreaterThan(4.5)
  })
  test('made once: the title follows, and the button does not', () => {
    const { unmount } = render(<OnceWrong />)
    expect(getComputedStyle(screen.getByRole('heading')).color).toBe(pink)
    expect(getComputedStyle(screen.getByRole('button')).backgroundColor).toBe(blue)
    html.dataset.theme = 'dark'
    expect(getComputedStyle(screen.getByRole('button')).backgroundColor).toBe(pink)
    delete html.dataset.theme
    unmount()
    render(<OnceRight />)
    expect(getComputedStyle(screen.getByRole('button')).backgroundColor).toBe(pink)
  })
  test('a context runs all 50 seats, and an attribute runs none', () => {
    const seats = Array.from({ length: 50 }, (_, n) => `Seat ${n + 1}`)
    for (const [{ Hall, Seat }, expected] of [[contextWrong, 50], [contextRight, 0]] as const) {
      const { unmount } = render(<><style>{tokens}</style><Hall>{seats.map((name) => <Seat key={name} name={name} />)}</Hall></>)
      takeRuns()
      click('Dark')
      expect(takeRuns().filter((name) => name === 'Seat')).toHaveLength(expected)
      expect(getComputedStyle(screen.getByText('Seat 50')).color).toBe(pink)
      unmount()
    }
  })
  test('a white field on a dark desk', () => {
    const { unmount } = render(<FieldWrong />)
    expect(look(screen.getByRole('textbox'))[1]).toBe(white)
    unmount()
    render(<FieldRight />)
    expect(look(screen.getByRole('textbox'))[1]).not.toBe(white)
  })
  test('a menu in the body has the theme of the page', () => {
    html.dataset.theme = 'dark'
    for (const [Foyer, expected] of [[PortalWrong, [pink, black]], [PortalRight, [ink, white]]] as const) {
      const { unmount } = render(<><style>{tokens + styles}</style><Foyer /></>)
      click('Languages')
      expect(look(screen.getByText('Next show: 20:00').parentElement!)).toEqual([ink, white])
      expect(look(screen.getByRole('list'))).toEqual(expected)
      unmount()
    }
  })
})

describe('questions', () => {
  test('the light part inherits the colour of its writing, already worked out', () => {
    render(<InheritQuestion />)
    const text = screen.getByText('Next show: 20:00')
    expect(getComputedStyle(text).color).toBe('rgb(255, 192, 203)')
    expect(getComputedStyle(text.parentElement!).backgroundColor).toBe(white)
  })
  test('a misspelt token does not fall back to the line before', () => {
    render(<MisspeltQuestion />)
    expect(getComputedStyle(screen.getByText('The doors are closed.')).backgroundColor).toBe('rgba(0, 0, 0, 0)')
  })
  test('back to the computer: the bug keeps the old theme, and the picker of the lesson does not', () => {
    const { unmount } = render(<SpotQuestion />)
    click('Dark')
    click('As the computer')
    expect(html.dataset.theme).toBe('dark')
    unmount()
    render(<ThemePicker />)
    fireEvent.click(screen.getByRole('radio', { name: 'Dark' }))
    fireEvent.click(screen.getByRole('radio', { name: 'As the computer' }))
    expect(html.dataset.theme).toBe('system')
  })
})
