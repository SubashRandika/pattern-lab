import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/board'

const todo = (): Parts.Column => ({ id: 'todo', title: 'To do', cards: [{ id: 'c1', title: 'Write tests', notes: 'Login and logout' }, { id: 'c2', title: 'Plan the sprint', notes: 'Ask the team first' }] })
const doing = (): Parts.Column => ({ id: 'doing', title: 'Doing', cards: [{ id: 'c3', title: 'Fix the login', notes: 'Only on phones' }] })
const done = (): Parts.Column => ({ id: 'done', title: 'Done', cards: [] })

const start = () => [todo(), doing(), done()]
/** The server's newer board: a card was added at the top of To do. */
const latest = () => [{ ...todo(), cards: [{ id: 'c4', title: 'Update the docs', notes: 'The new login' }, ...todo().cards] }, doing(), done()]

export default function checks({ Board }: typeof Parts): Check[] {
  type Tools = Pick<CheckTools, 'user' | 'screen'>
  const press = ({ user, screen }: Tools, name: string) => user.click(screen.getByRole('button', { name }))
  /** The titles in a column, read from the buttons that choose them. */
  const titles = ({ screen, within }: Pick<CheckTools, 'screen' | 'within'>, column: string) =>
    within(screen.getByRole('region', { name: column })).queryAllByRole('button', { name: /^Choose / }).map((b) => b.textContent?.replace('Choose ', '')).join(', ')
  const show = (render: CheckTools['render']) => render(<Board start={start()} latest={latest()} />)

  return [
    {
      name: 'Shows every card in its column',
      async run({ render, shown, expect, ...tools }) {
        show(render)
        expect(titles(tools, 'To do') === 'Write tests, Plan the sprint', `To do should show Write tests and Plan the sprint. It shows: ${titles(tools, 'To do')}.`)
        expect(shown('To do (2)') && shown('Doing (1)') && shown('Done (0)'), 'The headings should count the cards: To do (2), Doing (1) and Done (0).')
      },
    },
    {
      name: 'Moves a card to the end of the next column',
      async run({ render, shown, expect, ...tools }) {
        show(render)
        await press(tools, 'Move Write tests to Doing')
        expect(titles(tools, 'Doing') === 'Fix the login, Write tests', `Write tests should be last in Doing. Doing shows: ${titles(tools, 'Doing')}.`)
        expect(titles(tools, 'To do') === 'Plan the sprint' && shown('To do (1)'), `Write tests should have left To do. To do shows: ${titles(tools, 'To do')}.`)
      },
    },
    {
      name: 'A card moved twice is in Done, and only there',
      async run({ render, expect, ...tools }) {
        show(render)
        await press(tools, 'Move Write tests to Doing')
        await press(tools, 'Move Write tests to Done')
        const where = ['To do', 'Doing', 'Done'].filter((column) => titles(tools, column).split(', ').includes('Write tests'))
        expect(where.join() === 'Done', `Write tests should be in Done only. It is in: ${where.join(', ') || 'no column'}.`)
      },
    },
    {
      name: 'A new title shows everywhere',
      async run({ render, screen, user, shown, expect, within }) {
        show(render)
        await press({ screen, user }, 'Choose Write tests')
        await user.type(screen.getByRole('textbox', { name: 'Title' }), '!')
        expect(shown('Chosen: Write tests!'), 'The title is now “Write tests!”, and the heading of the chosen card should say so.')
        expect(titles({ screen, within }, 'To do').startsWith('Write tests!'), 'The card in To do should show its new title, “Write tests!”.')
      },
    },
    {
      name: 'The chosen card stays chosen when it moves',
      async run({ render, screen, user, shown, expect }) {
        show(render)
        await press({ screen, user }, 'Choose Write tests')
        await press({ screen, user }, 'Move Write tests to Doing')
        expect(shown('Chosen: Write tests'), 'Write tests was chosen and then moved. It should still be the chosen card. Does the board remember the card, or only where it was?')
      },
    },
    {
      name: 'The chosen card stays chosen when new cards arrive',
      async run({ render, screen, user, shown, expect }) {
        show(render)
        await press({ screen, user }, 'Choose Write tests')
        await press({ screen, user }, 'Load the latest')
        expect(shown('Chosen: Write tests'), 'A new card arrived at the top of To do. Write tests should still be the chosen card.')
      },
    },
    {
      name: 'Open notes stay open when new cards arrive',
      async run({ render, screen, user, shown, expect }) {
        show(render)
        await press({ screen, user }, 'Notes for Write tests')
        await press({ screen, user }, 'Load the latest')
        expect(shown('Login and logout'), 'The notes for Write tests were open, and should stay open after loading. Where does the board keep which notes are open?')
        expect(!shown('The new login'), 'Only the notes for Write tests were opened, but the new card shows its notes too.')
      },
    },
  ]
}
