import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/log'

const count = 1000
const rowHeight = 20
const height = 200
const lines: Parts.Line[] = Array.from({ length: count }, (_, i) => ({ id: i + 1, text: `Line ${i + 1}: GET /orders 200` }))

type Screen = CheckTools['screen']
const box = (screen: Screen) => screen.getByRole('region', { name: 'Log lines' })
const items = (screen: Screen) => screen.queryAllByRole('listitem')
const shows = (screen: Screen, n: number) => items(screen).some((item) => item.textContent?.startsWith(`Line ${n}:`))

/** Scrolls the box as a person would, and lets React draw the new lines. */
async function scrollTo(screen: Screen, settle: CheckTools['settle'], pixels: number) {
  const element = box(screen)
  element.scrollTop = pixels
  element.dispatchEvent(new Event('scroll'))
  await settle()
}

export default function checks({ LogView }: typeof Parts): Check[] {
  const setUp = (render: CheckTools['render']) => render(<LogView lines={lines} height={height} rowHeight={rowHeight} />)

  return [
    {
      name: 'Shows the first lines',
      run({ render, screen, expect }) {
        setUp(render)
        expect(shows(screen, 1) && shows(screen, 10), 'The log should start with lines 1 to 10, in a region called “Log lines”.')
      },
    },
    {
      name: 'Puts only the lines in view on the page',
      run({ render, screen, expect }) {
        setUp(render)
        const drawn = items(screen).length
        expect(drawn <= 30, `The box shows 10 lines at a time, and ${drawn} lines are on the page. Draw only those in view, and a few on each side.`)
      },
    },
    {
      name: 'Shows the lines where the box is scrolled to',
      async run({ render, screen, settle, expect }) {
        setUp(render)
        await scrollTo(screen, settle, 500 * rowHeight)
        expect(shows(screen, 501) && shows(screen, 510), 'Scrolled down by 500 lines, the box should show lines 501 to 510.')
      },
    },
    {
      name: 'The list is as tall as all its lines',
      run({ render, screen, expect }) {
        setUp(render)
        const list = box(screen).querySelector('ul')
        const tall = list ? parseFloat(list.style.height) : 0
        expect(tall === count * rowHeight, `The list (ul) should be ${count * rowHeight} pixels high, ${rowHeight} for each line, so that the scroll bar covers the whole log. It is ${tall || 'not set'}.`)
      },
    },
    {
      name: 'Each line says where it is in the log',
      async run({ render, screen, settle, expect }) {
        setUp(render)
        await scrollTo(screen, settle, 500 * rowHeight)
        const wrong = items(screen).filter((item) => {
          const n = Number(item.textContent?.match(/^Line (\d+):/)?.[1])
          return item.getAttribute('aria-posinset') !== String(n) || item.getAttribute('aria-setsize') !== String(count)
        })
        expect(wrong.length === 0, `A screen reader cannot count lines that are not on the page. Each li needs aria-posinset (its line number) and aria-setsize (${count}).`)
      },
    },
    {
      name: 'A pinned line stays pinned while it is in view',
      async run({ render, screen, user, settle, expect }) {
        setUp(render)
        await user.click(screen.getByRole('button', { name: 'Pin line 3' }))
        await scrollTo(screen, settle, 5 * rowHeight)
        const pin = screen.queryByRole('button', { name: 'Pin line 3' })
        const others = screen.queryAllByRole('button', { pressed: true }).map((button) => button.textContent)
        expect(pin?.getAttribute('aria-pressed') === 'true' && others.length === 1, `After scrolling a little, line 3 should still be pinned, and no other. Pinned now: ${others.join(', ') || 'none'}. Which key do the rows have?`)
      },
    },
    {
      name: 'Scrolling to the end shows the last line',
      async run({ render, screen, settle, expect }) {
        setUp(render)
        await scrollTo(screen, settle, count * rowHeight - height)
        expect(shows(screen, count), `Scrolled to the bottom, the box should show line ${count}, the last one.`)
      },
    },
  ]
}
