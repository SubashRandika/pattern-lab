import { act, Component, type ReactNode } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/rename-form'

type Renamed = { ok: true; name: string } | { ok: false; error: string }

/** A server that answers when the check says so. Answers given before the call wait for it. */
function fakeServer() {
  const entries = new Map<string, { promise: Promise<Renamed>; settle: (answer: Renamed | Error) => void; settled: boolean }>()
  function entry(name: string) {
    if (!entries.has(name)) {
      let settle!: (answer: Renamed | Error) => void
      const promise = new Promise<Renamed>((resolve, reject) => { settle = (answer) => (answer instanceof Error ? reject(answer) : resolve(answer)) })
      const record = { promise, settled: false, settle: (answer: Renamed | Error) => { record.settled = true; settle(answer) } }
      entries.set(name, record)
    }
    return entries.get(name)!
  }
  return {
    renameChannel: (name: string) => entry(name).promise,
    answer: (name: string, answer: Renamed = { ok: true, name }) => entry(name).settle(answer),
    fail: (name: string) => entry(name).settle(new Error('The server did not answer')),
    /** Answers everything still waiting. A check that left an action waiting would hold back the actions of the next one. */
    finish: () => entries.forEach((record, name) => { if (!record.settled) record.settle({ ok: true, name }) }),
  }
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p role="alert">The error boundary caught it.</p> : this.props.children }
}

/** A submit that starts an action must happen inside an awaited act. Otherwise React may never show its result. */
const inAct = (work: () => void) => act(async () => { work() })

export default function checks({ createRenameForm }: typeof Solution): Check[] {
  async function setUp({ render, screen, user, settle }: Pick<CheckTools, 'render' | 'screen' | 'user' | 'settle'>) {
    const server = fakeServer()
    const RenameForm = createRenameForm(server.renameChannel)
    await inAct(() => render(<Boundary><RenameForm /></Boundary>))
    const field = () => screen.queryByRole('textbox', { name: 'New name' }) as HTMLInputElement | null
    async function rename(name: string) {
      await user.clear(field()!)
      await user.type(field()!, name)
      await inAct(() => screen.getByRole('button', { name: 'Rename' }).click())
    }
    async function done() {
      server.finish()
      await settle()
      await settle()
    }
    return { server, field, rename, done, heading: () => screen.queryByRole('heading')?.textContent }
  }

  return [
    {
      name: 'Says that the rename is saving',
      async run(tools) {
        const form = await setUp(tools)
        await form.rename('ops')
        const said = tools.screen.queryAllByRole('status').some((s) => /saving/i.test(s.textContent ?? ''))
        await form.done()
        tools.expect(said, 'While the server works, an element with role="status" should say so, such as “Saving…”. Keep the element on the page, and change only its text.')
      },
    },
    {
      name: 'Shows the new name when the server agrees',
      async run(tools) {
        const form = await setUp(tools)
        await form.rename('ops')
        form.server.answer('ops')
        await tools.settle()
        tools.expect(form.heading() === '#ops', `The server renamed the channel to “ops”, but the heading says “${form.heading()}”.`)
      },
    },
    {
      name: 'Shows the server’s answer when a name is taken',
      async run(tools) {
        const form = await setUp(tools)
        await form.rename('random')
        form.server.answer('random', { ok: false, error: '#random is taken.' })
        await tools.settle()
        tools.expect(tools.screen.queryAllByRole('alert').some((a) => a.textContent === '#random is taken.'), 'The server said “#random is taken.”. Return the answer from the action and show it in an element with role="alert". Throwing it would hand it to the error boundary.')
      },
    },
    {
      name: 'Keeps what was typed when the name is taken',
      async run(tools) {
        const form = await setUp(tools)
        await form.rename('random')
        form.server.answer('random', { ok: false, error: '#random is taken.' })
        await tools.settle()
        tools.expect(form.field()?.value === 'random', 'The name was taken, and what was typed is gone. The form empties its fields after the action: give the field defaultValue from the state.')
      },
    },
    {
      name: 'Two quick renames end with the last one',
      async run(tools) {
        const form = await setUp(tools)
        await form.rename('design-team')
        await form.rename('design')
        form.server.answer('design')
        await tools.settle()
        form.server.answer('design-team')
        await form.done()
        tools.expect(form.heading() === '#design', `“design” was sent last, but the heading says “${form.heading()}”: the older answer arrived later and won. Let useActionState run the renames one after another.`)
      },
    },
    {
      name: 'An error that nobody expects reaches the error boundary',
      async run(tools) {
        const form = await setUp(tools)
        await form.rename('ops')
        form.server.fail('ops')
        await tools.settle()
        tools.expect(tools.shown('The error boundary caught it.'), 'The server failed, and the form hid the error. Let an error that you do not expect leave the action: the error boundary around the form shows it.')
      },
    },
    {
      name: 'Says “Saving…” until the last rename has finished',
      async run(tools) {
        const form = await setUp(tools)
        await form.rename('design-team')
        await form.rename('design')
        form.server.answer('design-team')
        await tools.settle()
        const saying = tools.screen.queryByText(/saving/i) !== null
        await form.done()
        tools.expect(saying, 'The first rename has finished, but the second is still on its way, and the page no longer says “Saving…”. Use the isPending of useActionState.')
      },
    },
  ]
}
