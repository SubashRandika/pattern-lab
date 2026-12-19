import { act } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/chore-list'

type Chore = Solution.Chore
type Answer = Solution.Answer

/** A server that answers when the check says so. Answers given before the call wait for it. */
function fakeServer() {
  const entries = new Map<string, { promise: Promise<Answer>; settle: (answer: Answer) => void; settled: boolean; agree: () => Answer }>()
  function entry(key: string, agree?: () => Answer) {
    if (!entries.has(key)) {
      let settle!: (answer: Answer) => void
      const promise = new Promise<Answer>((resolve) => { settle = resolve })
      const record = { promise, settled: false, agree: (): Answer => ({ ok: false, reason: 'Unknown.' }), settle: (answer: Answer) => { record.settled = true; settle(answer) } }
      entries.set(key, record)
    }
    const record = entries.get(key)!
    if (agree) record.agree = agree
    return record
  }
  let listener: ((chore: Chore) => void) | null = null
  const chores: Chore[] = [
    { id: 'bins', title: 'Take the bins out', done: false, who: 'You' },
    { id: 'bathroom', title: 'Clean the bathroom', done: false, who: 'Sam' },
  ]
  return {
    server: {
      chores,
      tickChore: (id: string, done: boolean) => entry(`tick ${id}`, () => ({ ok: true, chore: { ...chores.find((c) => c.id === id)!, done } })).promise,
      addChore: (title: string, id = `server-${title}`) => entry(`add ${title}`, () => ({ ok: true, chore: { id, title, done: false, who: 'Kofi' } })).promise,
      subscribe: (next: (chore: Chore) => void) => { listener = next; return () => { listener = null } },
    },
    /** The server agrees, as it would itself. */
    agree: (key: string) => { const record = entry(key); record.settle(record.agree()) },
    refuse: (key: string, reason: string) => entry(key).settle({ ok: false, reason }),
    flatmateAdds: (title: string) => act(() => listener?.({ id: `ana-${title}`, title, done: false, who: 'Ana' })),
    /** Answers everything still waiting. A check that left an action waiting would hold back the actions of the next one. */
    finish: () => entries.forEach((record) => { if (!record.settled) record.settle(record.agree()) }),
  }
}

/** A click or a submit that starts an action must happen inside an awaited act. Otherwise React may never show its result. */
const inAct = (work: () => void) => act(async () => { work() })

export default function checks({ createChoreList }: typeof Solution): Check[] {
  async function setUp({ render, screen, user, settle }: Pick<CheckTools, 'render' | 'screen' | 'user' | 'settle'>) {
    const fake = fakeServer()
    const ChoreList = createChoreList(fake.server)
    await inAct(() => render(<ChoreList />))
    const row = (title: string) => screen.queryAllByRole('listitem').find((li) => li.textContent?.includes(title))?.textContent ?? null
    const box = (title: string) => screen.queryByRole('checkbox', { name: title }) as HTMLInputElement | null
    async function add(title: string) {
      const field = screen.getByRole('textbox', { name: 'New chore' })
      await user.clear(field)
      await user.type(field, title)
      await inAct(() => screen.getByRole('button', { name: 'Add' }).click())
    }
    const tick = (title: string) => inAct(() => box(title)!.click())
    /** Calls that wait in a queue reach the server only when the one before has finished, so answer in rounds. */
    async function done() {
      for (let round = 0; round < 3; round++) {
        fake.finish()
        await settle()
      }
    }
    return { ...fake, row, box, add, tick, done }
  }

  return [
    {
      name: 'Ticks a chore at once',
      async run(tools) {
        const flat = await setUp(tools)
        await flat.tick('Take the bins out')
        const ticked = flat.box('Take the bins out')?.checked === true
        await flat.done()
        tools.expect(ticked, 'The server has not answered yet, and “Take the bins out” is not ticked. Show the tick at once with useOptimistic, inside startTransition.')
      },
    },
    {
      name: 'Shows a new chore at once, marked “Saving…”',
      async run(tools) {
        const flat = await setUp(tools)
        await flat.add('Buy milk')
        const row = flat.row('Buy milk')
        await flat.done()
        tools.expect(row !== null && /saving/i.test(row), row === null
          ? 'The server has not answered yet, and “Buy milk” is not on the list. Show it at once with useOptimistic, inside startTransition.'
          : `“Buy milk” is on the list, but its row says “${row}”. Mark a chore that is not saved yet with “Saving…”.`)
      },
    },
    {
      name: 'Shows the chore as the server kept it',
      async run(tools) {
        const flat = await setUp(tools)
        await flat.add('Buy milk')
        flat.agree('add Buy milk')
        await tools.settle()
        const row = flat.row('Buy milk')
        await flat.done()
        tools.expect(row !== null && row.includes('Kofi') && !/saving/i.test(row), row === null
          ? 'The server added “Buy milk”, and it disappeared from the list when the action ended. Put the server’s chore in the real state.'
          : `The server added “Buy milk” for Kofi, but its row says “${row}”.`)
      },
    },
    {
      name: 'Shows a flatmate’s chore while yours is saving',
      async run(tools) {
        const flat = await setUp(tools)
        await flat.add('Buy milk')
        await flat.flatmateAdds('Descale the kettle')
        const mine = flat.row('Buy milk')
        const theirs = flat.row('Descale the kettle')
        await flat.done()
        tools.expect(mine !== null && theirs !== null, mine === null
          ? '“Buy milk” is still saving, and it is not on the list. Show it at once with useOptimistic.'
          : 'Ana added “Descale the kettle”, and it is not on the list. Keep the chores that the server sends in the real state.')
      },
    },
    {
      name: 'Takes a refused tick back, and says which chore it was',
      async run(tools) {
        const flat = await setUp(tools)
        await flat.tick('Clean the bathroom')
        flat.refuse('tick bathroom', 'It is Sam’s turn this week.')
        await tools.settle()
        const ticked = flat.box('Clean the bathroom')?.checked
        const said = tools.screen.queryAllByRole('alert').some((a) => a.textContent?.includes('Clean the bathroom'))
        await flat.done()
        tools.expect(ticked === false && said, ticked !== false
          ? 'The server refused to tick “Clean the bathroom”, and it is still ticked. Leave the real state as it was: the tick goes back by itself.'
          : 'The server refused to tick “Clean the bathroom”, and nothing in role="alert" names the chore. Say which chore was refused, and why.')
      },
    },
    {
      name: 'A refusal keeps a flatmate’s chore',
      async run(tools) {
        const flat = await setUp(tools)
        await flat.tick('Clean the bathroom')
        await flat.flatmateAdds('Descale the kettle')
        flat.refuse('tick bathroom', 'It is Sam’s turn this week.')
        await tools.settle()
        const theirs = flat.row('Descale the kettle')
        await flat.done()
        tools.expect(theirs !== null, 'Ana added “Descale the kettle” while your tick was saving. When the tick was refused, her chore disappeared: the old list was put back. Leave the real state alone, and let useOptimistic fall back to it.')
      },
    },
    {
      name: 'Two new chores show at once',
      async run(tools) {
        const flat = await setUp(tools)
        await flat.add('Buy milk')
        await flat.add('Buy bread')
        const both = flat.row('Buy milk') !== null && flat.row('Buy bread') !== null
        await flat.done()
        tools.expect(both, 'Two chores were added, and the server has answered neither. Both should be on the list. useActionState would run the second only when the first is saved: start each in a transition of its own.')
      },
    },
  ]
}
