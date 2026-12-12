import { Profiler } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/tasks'

const start = () => [{ id: 1, title: 'Bake', done: false }, { id: 2, title: 'Shop', done: true }, { id: 3, title: 'Clean', done: false }]

export default function checks({ Tasks }: typeof Parts): Check[] {
  const tick = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, title: string) => user.click(screen.getByRole('checkbox', { name: title }))
  const press = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, name: string) => user.click(screen.getByRole('button', { name }))
  const titles = (screen: CheckTools['screen']) => screen.queryAllByRole('checkbox').map((box) => box.closest('label')?.textContent?.trim()).join(', ')

  return [
    {
      name: 'Counts the open tasks',
      async run({ render, shown, expect, ...tools }) {
        render(<Tasks start={start()} />)
        expect(shown('2 open'), 'Bake and Clean are open, so the page should say “2 open”.')
        await tick(tools, 'Bake')
        expect(shown('1 open'), 'After ticking Bake, the page should say “1 open”.')
      },
    },
    {
      name: 'Shows a tick at once',
      async run({ render, screen, expect, ...tools }) {
        render(<Tasks start={start()} />)
        await tick({ screen, ...tools }, 'Bake')
        expect((screen.getByRole('checkbox', { name: 'Bake' }) as HTMLInputElement).checked, 'Bake was ticked, but its box is still empty. Which list does the page show?')
      },
    },
    {
      name: 'Hides a task as soon as it is done',
      async run({ render, screen, expect, ...tools }) {
        render(<Tasks start={start()} />)
        await press({ screen, ...tools }, 'Only open tasks')
        expect(titles(screen) === 'Bake, Clean', `With “Only open tasks”, the list should show Bake and Clean. It shows: ${titles(screen)}.`)
        await tick({ screen, ...tools }, 'Bake')
        expect(titles(screen) === 'Clean', `Bake is done now, so only Clean should be left. The list shows: ${titles(screen)}.`)
      },
    },
    {
      name: 'The count does not depend on the filter',
      async run({ render, shown, expect, ...tools }) {
        render(<Tasks start={start()} />)
        const before = shown('2 open')
        await press(tools, 'Only open tasks')
        expect(before && shown('2 open'), 'Two tasks are open, with the filter and without it.')
      },
    },
    {
      name: 'The chosen task follows its new title',
      async run({ render, screen, user, shown, expect }) {
        render(<Tasks start={start()} />)
        await press({ screen, user }, 'Choose Bake')
        await user.type(screen.getByRole('textbox', { name: 'New title' }), '!')
        expect(shown('Chosen: Bake!'), 'The title was changed to “Bake!”, and the heading should follow. Does it show the task itself, or a copy from earlier?')
      },
    },
    {
      name: 'The chosen task stays when the filter hides it',
      async run({ render, shown, expect, ...tools }) {
        render(<Tasks start={start()} />)
        await press(tools, 'Choose Shop')
        await press(tools, 'Only open tasks')
        expect(shown('Chosen: Shop'), 'Shop is hidden by the filter, but it is still the chosen task.')
      },
    },
    {
      name: 'One click, one step',
      async run({ render, expect, ...tools }) {
        let steps = 0
        render(<Profiler id="tasks" onRender={() => { steps++ }}><Tasks start={start()} /></Profiler>)
        expect(steps === 1, `The page needed ${steps} steps to show the tasks for the first time. The first answer was wrong, and an effect corrected it.`)
        await tick(tools, 'Bake')
        expect(steps === 2, 'One tick should change the page once. Here an effect changed it a second time, so for a moment the page was wrong.')
      },
    },
  ]
}
