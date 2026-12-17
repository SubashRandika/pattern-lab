import { useState } from 'react'
import type { Check } from '@/content/challenge'
import type * as Parts from './solution/dashboard'
import type { Widget } from './solution/dashboard'

const total: Widget = { id: 'a', kind: 'total', title: 'Visitors', value: 412 }
const list: Widget = { id: 'b', kind: 'list', title: 'Tours', items: ['Blue Rooms', 'Children'] }
const note: Widget = { id: 'c', kind: 'note', title: 'Night shift' }

export default function checks({ Dashboard }: typeof Parts): Check[] {
  return [
    {
      name: 'Shows each widget, in the saved order',
      run({ render, screen, shown, expect }) {
        render(<Dashboard widgets={[list, total]} />)
        expect(shown('412') && shown('Blue Rooms'), 'A “total” should show its value, and a “list” its items.')
        const titles = screen.queryAllByRole('heading').map((heading) => heading.textContent)
        expect(titles.join() === 'Tours,Visitors', 'The widgets should stand in the order in which they were saved.')
      },
    },
    {
      name: 'Says so when it does not know a kind',
      run({ render, screen, shown, expect }) {
        render(<Dashboard widgets={[{ id: 'x', kind: 'weather', title: 'Harbour' }, total]} />)
        expect(shown('412'), 'One widget that nobody knows should not take the others away.')
        expect(screen.queryByRole('region', { name: 'Harbour' }) !== null, 'A widget of an unknown kind should leave a section with its title. Otherwise nobody finds out that something is missing.')
        expect(shown('This widget cannot be shown here.'), 'The section should say “This widget cannot be shown here.”')
      },
    },
    {
      name: 'Is not fooled by names that every object has',
      run({ render, shown, expect }) {
        const strange = (kind: string) => `A widget of the kind “${kind}” is not one of yours, but every object has something with this name. Ask with \`Object.hasOwn\` first.`
        render(<Dashboard widgets={[{ id: 'x', kind: 'toString', title: 'Strange' }, total]} />)
        expect(shown('412') && !(document.body.textContent ?? '').includes('[object'), strange('toString'))
        render(<Dashboard widgets={[{ id: 'x', kind: 'constructor', title: 'Strange' }, { ...total, value: 413 }]} />)
        expect(shown('413'), strange('constructor'))
      },
    },
    {
      name: 'Takes kinds from the page',
      run({ render, shown, expect }) {
        const Weather = ({ title }: Widget) => <p>{title}: rain</p>
        render(<Dashboard widgets={[{ id: 'x', kind: 'weather', title: 'Harbour' }, total]} kinds={{ weather: Weather }} />)
        expect(shown('Harbour: rain'), 'The page gave a component for “weather” in `kinds`. The dashboard should use it, and give it what was saved.')
        expect(shown('412'), 'The kinds of the page come in addition. The dashboard should still know its own.')
      },
    },
    {
      name: 'Says that it is empty',
      run({ render, shown, expect }) {
        render(<Dashboard widgets={[]} />)
        expect(shown('No widgets yet.'), 'Without any widgets, the dashboard should say “No widgets yet.”')
      },
    },
    {
      name: 'Lets a note move with its text',
      async run({ render, screen, user, expect }) {
        function Page() {
          const [widgets, setWidgets] = useState([note, { ...note, id: 'd', title: 'Morning shift' }])
          return <><button onClick={() => setWidgets(widgets.toReversed())}>Change the order</button><Dashboard widgets={widgets} /></>
        }
        render(<Page />)
        const text = (title: string) => screen.queryByRole<HTMLTextAreaElement>('textbox', { name: `Text of ${title}` })
        expect(text('Night shift') !== null, 'A “note” should have a text box, called “Text of” and its title.')
        await user.type(text('Night shift')!, 'Lock the gate')
        await user.click(screen.getByRole('button', { name: 'Change the order' }))
        expect(text('Night shift')?.value === 'Lock the gate' && text('Morning shift')?.value === '', 'After the order changed, the text is in the wrong note. The place in the list is no good as a key, because it changes.')
      },
    },
    {
      name: 'Follows the settings',
      async run({ render, screen, user, shown, expect }) {
        function Page() {
          const [widgets, setWidgets] = useState([total])
          return <><button onClick={() => setWidgets([list])}>Other widgets</button><Dashboard widgets={widgets} /></>
        }
        render(<Page />)
        await user.click(screen.getByRole('button', { name: 'Other widgets' }))
        expect(shown('Blue Rooms') && !shown('412'), 'When the page gives other widgets, the dashboard should show those. Use the prop as it arrives, and keep no copy of it.')
      },
    },
  ]
}
