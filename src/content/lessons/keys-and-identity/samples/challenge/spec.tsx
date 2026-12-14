import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/ranking'

const start = (): Parts.Book[] => [
  { id: 'b1', title: 'Dune' },
  { id: 'b2', title: 'Emma' },
  { id: 'b3', title: 'Ulysses' },
]

export default function checks({ Ranking }: typeof Parts): Check[] {
  type Tools = Pick<CheckTools, 'user' | 'screen'>
  const press = ({ user, screen }: Tools, name: string) => user.click(screen.getByRole('button', { name }))
  const note = ({ screen }: Pick<CheckTools, 'screen'>, title: string) => (screen.getByRole('textbox', { name: `Note for ${title}` }) as HTMLInputElement).value
  const write = async ({ user, screen }: Tools, title: string, text: string) => user.type(screen.getByRole('textbox', { name: `Note for ${title}` }), text)
  const draft = ({ screen }: Pick<CheckTools, 'screen'>) => (screen.getByRole('textbox', { name: 'Title' }) as HTMLInputElement).value
  const show = (render: CheckTools['render']) => render(<Ranking start={start()} />)

  return [
    {
      name: 'Shows the books in order',
      run({ render, screen, expect }) {
        show(render)
        const order = screen.getAllByRole('button', { name: /^Edit / }).map((b) => b.textContent?.replace('Edit ', '')).join(', ')
        expect(order === 'Dune, Emma, Ulysses', `The list should show Dune, Emma and Ulysses, in that order. It shows: ${order}.`)
      },
    },
    {
      name: 'A note stays with its book when a book above is removed',
      async run({ render, expect, ...tools }) {
        show(render)
        await write(tools, 'Emma', 'Funny')
        await press(tools, 'Remove Dune')
        expect(note(tools, 'Emma') === 'Funny', `The note for Emma was “Funny”. After removing Dune, it says “${note(tools, 'Emma')}”. How does React know which row is Emma’s?`)
      },
    },
    {
      name: 'A note moves with its book',
      async run({ render, expect, ...tools }) {
        show(render)
        await write(tools, 'Ulysses', 'Long')
        await press(tools, 'Move Ulysses up')
        expect(note(tools, 'Ulysses') === 'Long' && note(tools, 'Emma') === '', `Ulysses moved up past Emma. Its note should go with it. Now Ulysses has “${note(tools, 'Ulysses')}” and Emma has “${note(tools, 'Emma')}”.`)
      },
    },
    {
      name: 'A new book starts with an empty note',
      async run({ render, screen, user, expect }) {
        show(render)
        await write({ screen, user }, 'Dune', 'Sand')
        await user.type(screen.getByRole('textbox', { name: 'New book' }), 'Ivanhoe')
        await press({ screen, user }, 'Add to the top')
        expect(note({ screen }, 'Ivanhoe') === '' && note({ screen }, 'Dune') === 'Sand', `Ivanhoe was added at the top. Its note should be empty, and Dune should keep “Sand”. Now Ivanhoe has “${note({ screen }, 'Ivanhoe')}” and Dune has “${note({ screen }, 'Dune')}”.`)
      },
    },
    {
      name: 'The editor starts fresh for another book',
      async run({ render, screen, user, expect }) {
        show(render)
        await press({ screen, user }, 'Edit Dune')
        await user.type(screen.getByRole('textbox', { name: 'Title' }), '!')
        await press({ screen, user }, 'Edit Emma')
        expect(draft({ screen }) === 'Emma', `After choosing Emma, the editor should show “Emma”. It shows “${draft({ screen })}”, the draft for another book.`)
      },
    },
    {
      name: 'The editor keeps its draft while the list changes',
      async run({ render, screen, user, expect }) {
        show(render)
        await press({ screen, user }, 'Edit Dune')
        await user.type(screen.getByRole('textbox', { name: 'Title' }), '!')
        await press({ screen, user }, 'Move Ulysses up')
        expect(draft({ screen }) === 'Dune!', `The draft was “Dune!”. After moving another book, it is “${draft({ screen })}”. Is the editor a new component at each render?`)
      },
    },
    {
      name: 'A renamed book keeps its note',
      async run({ render, screen, user, expect }) {
        show(render)
        await write({ screen, user }, 'Emma', 'Funny')
        await press({ screen, user }, 'Edit Emma')
        await user.type(screen.getByRole('textbox', { name: 'Title' }), '!')
        await press({ screen, user }, 'Save')
        expect(note({ screen }, 'Emma!') === 'Funny', `Emma is now “Emma!”, and still the same book. Its note should still be “Funny”. It is “${note({ screen }, 'Emma!')}”.`)
      },
    },
  ]
}
