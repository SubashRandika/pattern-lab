import { useState, type ComponentProps } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/pill'

/** A link of a router: it takes `to`, and passes the rest on. */
const RouterLink = ({ to, ...rest }: ComponentProps<'a'> & { to: string }) => <a href={`#${to}`} {...rest} />

export default function checks({ Pill }: typeof Parts): Check[] {
  return [
    {
      name: 'Is the element that the page chooses',
      run({ render, screen, expect }) {
        render(<><Pill>New</Pill><Pill as="time">Friday</Pill></>)
        expect(screen.queryByText('New')?.tagName === 'SPAN', 'Without `as`, a pill should be a `span`.')
        const time = screen.queryByText('Friday')
        expect(time?.tagName === 'TIME', '`<Pill as="time">` should be a `time` element.')
        expect(!time!.hasAttribute('as'), '`as` is a prop of `Pill`, and it has reached the element on the page. Take it out of the props that you pass on.')
      },
    },
    {
      name: 'Can be a component',
      run({ render, screen, expect }) {
        render(<Pill as={RouterLink} to="/jazz" tone="strong">Jazz</Pill>)
        const link = screen.queryByRole('link', { name: 'Jazz' })
        expect(link?.getAttribute('href') === '#/jazz', '`<Pill as={RouterLink} to="/jazz">` should render a `RouterLink`, and give it `to`.')
        expect(link!.classList.contains('pill') && link!.classList.contains('strong'), 'The component should get the look of a pill as its `className`.')
      },
    },
    {
      name: 'Passes on what it does not know',
      async run({ render, screen, user, expect }) {
        let clicks = 0
        render(<><Pill as="time" dateTime="2027-01-08">Friday</Pill><Pill as="button" aria-pressed onClick={() => clicks++}>Jazz</Pill></>)
        expect(screen.queryByText('Friday')?.getAttribute('datetime') === '2027-01-08', 'The `dateTime` of the page should reach the `time` element.')
        const button = screen.queryByRole('button', { name: 'Jazz' })
        expect(button?.getAttribute('aria-pressed') === 'true', 'The `aria-pressed` of the page should reach the button.')
        await user.click(button!)
        expect(clicks === 1, 'A click on the pill should call the `onClick` of the page.')
      },
    },
    {
      name: 'Keeps its look beside a class of the page',
      run({ render, screen, expect }) {
        render(<Pill as="strong" tone="strong" className="wide">Sold out</Pill>)
        const classes = screen.queryByText('Sold out')?.classList
        expect(classes?.contains('wide') === true, 'The class that the page gives should be on the element.')
        expect(classes!.contains('pill') && classes!.contains('strong'), 'The class of the page has replaced the look of the pill. The element needs both.')
      },
    },
    {
      name: 'Gives its element to the page',
      run({ render, expect }) {
        let element: Element | null = null
        render(<Pill as="button" ref={(found: HTMLButtonElement | null) => { element = found ?? element }}>Jazz</Pill>)
        expect((element as Element | null)?.tagName === 'BUTTON', 'A `ref` on the pill should give the page the button. In React 19, `ref` is a prop like any other.')
      },
    },
    {
      name: 'Does not send a form by accident',
      async run({ render, screen, user, expect }) {
        let sent = 0
        render(
          <form onSubmit={(event) => { event.preventDefault(); sent++ }}>
            <Pill as="button">Jazz</Pill><Pill as="button" type="submit">Show</Pill><Pill as="a" href="#all">All</Pill>
          </form>,
        )
        const [jazz, show] = [screen.queryByRole('button', { name: 'Jazz' }), screen.queryByRole('button', { name: 'Show' })]
        expect(jazz !== null && show !== null, '`<Pill as="button">` should be a button.')
        await user.click(jazz!)
        expect(sent === 0, 'A button in a form sends it, unless its type is “button”. Make that the type of a pill that is a button.')
        await user.click(show!)
        expect(sent === 1, 'When the page says `type="submit"`, the button should send the form.')
        expect(!screen.getByText('All').hasAttribute('type'), 'Only a button needs the type “button”. A link should not get one.')
      },
    },
    {
      name: 'Stays the same element while the page changes',
      async run({ render, screen, user, shown, expect }) {
        function Filter() {
          const [on, setOn] = useState(false)
          return <><Pill as="button" onClick={() => setOn(!on)}>Jazz</Pill><p>{on ? 'Only jazz' : 'Everything'}</p></>
        }
        render(<Filter />)
        const before = screen.queryByRole('button', { name: 'Jazz' })
        expect(before !== null, '`<Pill as="button">` should be a button.')
        await user.click(before!)
        expect(shown('Only jazz'), 'A click on the pill should call the `onClick` of the page.')
        expect(screen.queryByRole('button', { name: 'Jazz' }) === before && document.activeElement === before, 'After the click, there is a new button, and the keyboard has lost its place. Do not make a component inside `Pill`: use the one that the page gives you.')
      },
    },
  ]
}
