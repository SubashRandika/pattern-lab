import { useState } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/panel'

export default function checks({ Panel }: typeof Parts): Check[] {
  return [
    {
      name: 'Puts each part in its own place',
      run({ render, screen, expect }) {
        const Footer = () => <p>12 loans</p>
        render(<Panel footer={<Footer />} actions={<button>Export</button>} title="Loans"><p>Ada has Dune</p></Panel>)
        const parts = [
          screen.queryByRole('heading', { name: 'Loans' }), screen.queryByRole('button', { name: 'Export' }),
          screen.queryByText('Ada has Dune'), screen.queryByText('12 loans'),
        ]
        expect(parts.every((part) => part !== null), 'The title, the actions, the content and the footer should all be on the page.')
        const ordered = parts.every((part, i) => i === 0 || (parts[i - 1]!.compareDocumentPosition(part!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0)
        expect(ordered, 'The order should be: title, actions, content, footer. It must not depend on the order in which the page gives them.')
      },
    },
    {
      name: 'Shows the latest parts',
      async run({ render, screen, user, shown, expect }) {
        function Page() {
          const [count, setCount] = useState(0)
          return <Panel title="Loans" actions={<button onClick={() => setCount(count + 1)}>Lend</button>} footer={`${count} lent`}>List</Panel>
        }
        render(<Page />)
        const lend = screen.queryByRole('button', { name: 'Lend' })
        expect(lend !== null, 'The button given as actions is not on the page.')
        await user.click(lend!)
        await user.click(lend!)
        expect(shown('2 lent'), 'After two clicks on the page’s button, the footer should say “2 lent”. Show the parts as they arrive, and keep no copy.')
      },
    },
    {
      name: 'Leaves nothing behind for a part that is not there',
      run({ render, screen, expect }) {
        render(<Panel title="Loans" actions={false} help={null} footer={null}>List</Panel>)
        const panel = screen.queryByRole('region', { name: 'Loans' })
        expect(panel !== null, 'Keep the section with the title as its aria-label.')
        expect([...panel!.querySelectorAll('*')].every((element) => element.childNodes.length > 0), 'There is an empty box on the page. A part can be left out, or be null or false.')
        expect(screen.queryByRole('button') === null, 'Without help, there should be no Help button.')
      },
    },
    {
      name: 'Shows a 0 like any other value',
      run({ render, screen, expect }) {
        const boxOf = (footer: number) => {
          render(<Panel title={`Loans ${footer}`} footer={footer}>List</Panel>)
          return screen.queryAllByText(String(footer)).at(-1)?.tagName
        }
        const twelve = boxOf(12)
        expect(twelve !== undefined, 'A number given as the footer is not on the page.')
        expect(boxOf(0) === twelve, 'The footer 12 is in a box, and the footer 0 is not. `0 && …` gives 0, so compare with null instead.')
      },
    },
    {
      name: 'Opens and closes the help',
      async run({ render, screen, user, shown, expect }) {
        render(<Panel title="Loans" help={<p>Three weeks</p>}>List</Panel>)
        const button = screen.queryByRole('button', { name: 'Help' })
        expect(button !== null, 'When the page gives help, there should be a button called “Help”.')
        expect(!shown('Three weeks') && button!.getAttribute('aria-expanded') === 'false', 'The help starts closed, and the button says so with aria-expanded.')
        await user.click(button!)
        expect(shown('Three weeks') && button!.getAttribute('aria-expanded') === 'true', 'A click should show the help, and change aria-expanded.')
        await user.click(button!)
        expect(!shown('Three weeks'), 'A second click should close the help.')
      },
    },
    {
      name: 'Does not run the help before it is opened',
      async run({ render, screen, user, expect }) {
        const runs: string[] = []
        const Guide = () => {
          runs.push('Guide')
          return <p>Three weeks</p>
        }
        render(<Panel title="Loans" help={<Guide />}>List</Panel>)
        const before = runs.length
        const button = screen.queryByRole('button', { name: 'Help' })
        expect(button !== null, 'When the page gives help, there should be a button called “Help”.')
        await user.click(button!)
        expect(before === 0, 'The help ran although it was closed. Hiding it is not enough: put it on the page only while it is open.')
        expect(runs.length > 0, 'The help should run once it is opened.')
      },
    },
    {
      name: 'Has a footer of its own, unless the page says otherwise',
      run({ render, screen, shown, expect }) {
        const own = () => screen.queryAllByText('Updated today').length
        render(<Panel title="Loans">List</Panel>)
        expect(own() === 1, 'Without a footer from the page, the panel should say “Updated today”.')
        render(<Panel title="Members" footer="Closed">List</Panel>)
        expect(shown('Closed') && own() === 1, 'A footer from the page should replace the panel’s own.')
        render(<Panel title="Books" footer={null}>List</Panel>)
        expect(own() === 1, '`footer={null}` means that the page wants no footer. The panel’s own is only for a footer that is left out.')
      },
    },
  ]
}
