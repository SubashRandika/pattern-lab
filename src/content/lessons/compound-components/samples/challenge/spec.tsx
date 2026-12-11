import type { ReactNode } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/accordion'

export default function checks({ Accordion, Content, Header, Item }: typeof Parts): Check[] {
  const faq = (
    <Accordion>
      <Item id="delivery"><Header>Delivery</Header><Content>Two days</Content></Item>
      <Item id="returns"><Header>Returns</Header><Content>Thirty days</Content></Item>
    </Accordion>
  )

  return [
    {
      name: 'Every item starts closed',
      run({ render, shown, expect }) {
        render(faq)
        expect(!shown('Two days') && !shown('Thirty days'), 'No content should show until a header is clicked.')
      },
    },
    {
      name: 'Clicking a header opens its item, and clicking again closes it',
      async run({ render, screen, user, shown, expect }) {
        render(faq)
        const header = screen.getByRole('button', { name: 'Delivery' })
        await user.click(header)
        expect(shown('Two days'), 'Clicking “Delivery” should show its content.')
        await user.click(header)
        expect(!shown('Two days'), 'Clicking “Delivery” a second time should hide its content.')
      },
    },
    {
      name: 'Opening one item closes the other',
      async run({ render, screen, user, shown, expect }) {
        render(faq)
        await user.click(screen.getByRole('button', { name: 'Delivery' }))
        await user.click(screen.getByRole('button', { name: 'Returns' }))
        expect(shown('Thirty days'), 'Clicking “Returns” should show its content.')
        expect(!shown('Two days'), 'Opening “Returns” should close “Delivery”.')
      },
    },
    {
      name: 'Headers tell assistive technology whether they are open',
      async run({ render, screen, user, expect }) {
        render(faq)
        const header = screen.getByRole('button', { name: 'Delivery' })
        expect(header.getAttribute('aria-expanded') === 'false', 'A closed header needs aria-expanded="false".')
        await user.click(header)
        expect(header.getAttribute('aria-expanded') === 'true', 'An open header needs aria-expanded="true".')
      },
    },
    {
      name: 'Two accordions do not affect each other',
      async run({ render, screen, user, shown, expect }) {
        const one = (title: string, text: string) => <Accordion><Item id="same"><Header>{title}</Header><Content>{text}</Content></Item></Accordion>
        render(<>{one('First', 'First text')}{one('Second', 'Second text')}</>)
        await user.click(screen.getByRole('button', { name: 'First' }))
        expect(shown('First text'), 'Clicking “First” should show its content.')
        expect(!shown('Second text'), 'An item in another accordion opened too. Keep the state inside Accordion.')
        await user.click(screen.getByRole('button', { name: 'Second' }))
        expect(shown('First text') && shown('Second text'), 'Each accordion should keep its own open item. Keep the state inside Accordion.')
      },
    },
    {
      name: 'Parts work inside your own components',
      async run({ render, screen, user, shown, expect }) {
        const Question = ({ title, children }: { title: string; children: ReactNode }) => <div><h3><Header>{title}</Header></h3><div><Content>{children}</Content></div></div>
        render(<Accordion><div><Item id="a"><Question title="Wrapped">Hidden text</Question></Item></div></Accordion>)
        expect(!shown('Hidden text'), 'Wrapped content should start closed.')
        await user.click(screen.getByRole('button', { name: 'Wrapped' }))
        expect(shown('Hidden text'), 'A header inside another component should still open its item.')
      },
    },
    {
      name: 'A part in the wrong place explains the mistake',
      run({ errorFrom, expect }) {
        expect(/Accordion/.test(errorFrom(<Item id="a">Text</Item>) ?? ''), 'Item outside Accordion should throw an error that mentions Accordion.')
        expect(/Item/.test(errorFrom(<Accordion><Header>Title</Header></Accordion>) ?? ''), 'Header outside Item should throw an error that mentions Item.')
        expect(/Item/.test(errorFrom(<Accordion><Content>Text</Content></Accordion>) ?? ''), 'Content outside Item should throw an error that mentions Item.')
      },
    },
  ]
}
