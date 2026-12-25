import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/desk'

const light = { page: 'rgb(255, 255, 255)', text: 'rgb(21, 24, 30)', accent: 'rgb(31, 95, 214)', onAccent: 'rgb(255, 255, 255)' }
const dark = { page: 'rgb(11, 13, 18)', text: 'rgb(242, 184, 174)', accent: 'rgb(242, 184, 174)', onAccent: 'rgb(11, 13, 18)' }

const colour = (element: Element) => getComputedStyle(element).color
const clear = 'rgba(0, 0, 0, 0)'
/** The background that is seen behind an element: its own, or the nearest one around it. */
function ground(element: Element | null): string {
  for (; element; element = element.parentElement) if (getComputedStyle(element).backgroundColor !== clear) return getComputedStyle(element).backgroundColor
  return light.page
}

/** How bright a colour is, from 0 to 1, and how well two of them can be told apart, from 1 to 21, as WCAG defines both. */
function brightness(rgb: string) {
  const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).map((n) => { const c = Number(n) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0)
}
function contrast(element: Element) {
  const [bright, dim] = [brightness(colour(element)), brightness(ground(element))].sort((a, b) => b - a)
  return (bright! + 0.05) / (dim! + 0.05)
}

export default function checks({ Desk }: typeof Solution): Check[] {
  const button = ({ screen }: CheckTools, name: string) => screen.getByRole('button', { name })
  const toggle = (t: CheckTools) => t.user.click(button(t, 'Dark'))
  /** Fails when an element does not have this writing on this background. */
  function looks(t: CheckTools, element: Element, what: string, writing: string, background: string) {
    t.expect(ground(element) === background, `${what} should have the background ${background}. It has ${ground(element)}.`)
    t.expect(colour(element) === writing, `${what} should have the writing ${writing}. It has ${colour(element)}.`)
  }

  return [
    {
      name: 'The desk starts in the light',
      run(t) {
        t.render(<Desk />)
        looks(t, t.screen.getByRole('heading', { name: 'Winter Sky' }), 'The title', light.text, light.page)
        looks(t, button(t, 'Start the show'), 'The start button', light.onAccent, light.accent)
      },
    },
    {
      name: '“Dark” makes the desk dark, and light again',
      async run(t) {
        t.render(<Desk />)
        const title = t.screen.getByRole('heading', { name: 'Winter Sky' })
        await toggle(t)
        looks(t, title, 'In the dark, the title', dark.text, dark.page)
        await toggle(t)
        looks(t, title, 'After a second click, the title', light.text, light.page)
      },
    },
    {
      name: 'The start button follows',
      async run(t) {
        t.render(<Desk />)
        await toggle(t)
        looks(t, button(t, 'Start the show'), 'In the dark, the start button', dark.onAccent, dark.accent)
      },
    },
    {
      name: 'The menu of the lamps follows',
      async run(t) {
        t.render(<Desk />)
        await t.user.click(button(t, 'Lamps'))
        const lamp = () => t.within(t.screen.getByRole('group', { name: 'Lamps' })).getByText('Aisle')
        looks(t, lamp(), 'In the light, the menu', light.text, light.page)
        await toggle(t)
        looks(t, lamp(), 'In the dark, the menu', dark.text, dark.page)
      },
    },
    {
      name: 'The foyer stays light',
      async run(t) {
        t.render(<Desk />)
        await toggle(t)
        looks(t, t.screen.getByText('Next show: 20:00'), 'While the desk is dark, the text for the foyer', light.text, light.page)
        looks(t, button(t, 'Book a seat'), 'While the desk is dark, the button for the foyer', light.onAccent, light.accent)
      },
    },
    {
      name: 'The field is dark too',
      async run(t) {
        t.render(<Desk />)
        await toggle(t)
        const field = t.screen.getByRole('textbox', { name: 'Announcement' })
        t.expect(brightness(ground(field)) < 0.1, `In the dark, the field for the announcement is still bright: ${ground(field)}.`)
        t.expect(contrast(field) >= 4.5, 'In the dark, the text in the field cannot be read.')
      },
    },
    {
      name: 'The hint can be read in both themes',
      async run(t) {
        t.render(<Desk />)
        const hint = t.screen.getByText('The doors close at 20:00.')
        for (const theme of ['light', 'dark']) {
          t.expect(contrast(hint) >= 4.5, `In the ${theme} theme, the hint has a contrast of ${contrast(hint).toFixed(1)} to 1. It needs at least 4.5.`)
          await toggle(t)
        }
      },
    },
  ]
}
