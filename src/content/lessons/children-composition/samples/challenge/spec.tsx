import { useState } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/card'

export default function checks({ Card }: typeof Parts): Check[] {
  return [
    {
      name: 'Shows the title as a heading',
      run({ render, screen, expect }) {
        render(<Card title="Team"><p>Two people</p></Card>)
        expect(screen.queryByRole('heading', { name: 'Team' }) !== null, 'Keep the title in a heading.')
      },
    },
    {
      name: 'Shows whatever the page puts in it',
      run({ render, screen, shown, expect }) {
        render(<Card title="Team"><p>Two people</p><ul><li>Ada</li><li>Grace</li></ul></Card>)
        expect(shown('Two people'), 'The paragraph between the tags is not on the page.')
        expect(screen.queryAllByRole('listitem').length === 2, 'Everything between the tags should be on the page, not only the first part.')
      },
    },
    {
      name: 'Leaves the content connected to the page',
      async run({ render, screen, user, shown, expect }) {
        function Page() {
          const [count, setCount] = useState(0)
          return <Card title="Team"><button onClick={() => setCount(count + 1)}>Invite</button>{`${count} invited`}</Card>
        }
        render(<Page />)
        const invite = screen.queryByRole('button', { name: 'Invite' })
        expect(invite !== null, 'A button between the tags is not on the page.')
        await user.click(invite!)
        expect(shown('1 invited'), 'After a click, the page’s new content should be in the card.')
      },
    },
    {
      name: 'Hides the content, and shows it again',
      async run({ render, screen, user, shown, expect }) {
        render(<Card title="Team"><p>Two people</p></Card>)
        const hide = screen.queryByRole('button', { name: 'Hide Team' })
        expect(hide !== null, 'A card starts open, with a button called “Hide” and the title, such as “Hide Team”.')
        await user.click(hide!)
        expect(!shown('Two people'), 'The content should be hidden after a click on Hide.')
        const show = screen.queryByRole('button', { name: 'Show Team' })
        expect(show !== null, 'While the content is hidden, the button should be called “Show” and the title.')
        await user.click(show!)
        expect(shown('Two people'), 'The content should be back after a click on Show.')
      },
    },
    {
      name: 'Tells screen readers whether it is open',
      async run({ render, screen, user, expect }) {
        render(<Card title="Team"><p>Two people</p></Card>)
        const state = () => screen.queryByRole('button', { name: /Team/ })?.getAttribute('aria-expanded')
        const before = state()
        const button = screen.queryByRole('button', { name: /Team/ })
        expect(button !== null, 'The card needs a button with the title in its name.')
        await user.click(button!)
        expect(before !== state() && [before, state()].every((value) => value === 'true' || value === 'false'), 'Set aria-expanded on the button. It should change with every click.')
      },
    },
    {
      name: 'Keeps what the user typed while it is hidden',
      async run({ render, screen, user, expect }) {
        render(<Card title="Profile"><input aria-label="Your name" /></Card>)
        const box = () => screen.queryByLabelText('Your name') as HTMLInputElement | null
        const toggle = () => screen.queryByRole('button', { name: /Profile/ })
        expect(box() !== null && toggle() !== null, 'The card should show its content, and a button that hides it.')
        // Works for a card that starts hidden too, so that it fails only where it should.
        if (!screen.queryByRole('textbox')) await user.click(toggle()!)
        await user.type(box()!, 'Ada')
        await user.click(toggle()!)
        await user.click(toggle()!)
        expect(box()?.value === 'Ada', 'The text box was emptied. If you remove the content, React forgets its state. Hide it instead.')
      },
    },
    {
      name: 'Works inside another card',
      async run({ render, screen, user, shown, expect }) {
        render(<Card title="Team"><p>Two people</p><Card title="Guests"><p>Nobody yet</p></Card></Card>)
        const toggle = screen.queryByRole('button', { name: /Guests/ })
        expect(toggle !== null, 'The inner card and its button are not on the page.')
        const before = shown('Two people')
        await user.click(toggle!)
        expect(shown('Two people') === before, 'The button of the inner card changed the outer one. Each card needs its own state.')
      },
    },
  ]
}
