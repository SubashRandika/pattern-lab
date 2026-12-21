import { act } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/proposal-form'

type Proposal = Solution.Proposal

/** A server that keeps what it receives, and answers when the check says so. */
function fakeServer() {
  const waiting: (() => void)[] = []
  const receive = (kept: Proposal[]): Solution.ToServer => async (data) => {
    const proposal = { title: String(data.get('title') ?? ''), abstract: String(data.get('abstract') ?? ''), level: String(data.get('level')) as Proposal['level'] }
    kept.push(proposal)
    await new Promise<void>((resolve) => { waiting.push(resolve) })
    return proposal
  }
  const sent: Proposal[] = []
  const drafts: Proposal[] = []
  return { sent, drafts, submitProposal: receive(sent), saveDraft: receive(drafts), waiting }
}

export default function checks({ ProposalForm }: typeof Solution): Check[] {
  type Page = ReturnType<typeof setUp>
  function setUp(t: CheckTools) {
    const server = fakeServer()
    t.render(<ProposalForm submitProposal={server.submitProposal} saveDraft={server.saveDraft} />)
    const field = (label: string) => t.screen.getByLabelText(label) as HTMLInputElement
    const button = (name: string) => t.screen.getByRole('button', { name })
    /** Types over what the field holds: user-event does not notice when a form is reset. */
    async function write(title: string, abstract: string) {
      for (const [label, text] of [['Title', title], ['Abstract', abstract]] as const) {
        await t.user.clear(field(label))
        await t.user.type(field(label), text)
      }
    }
    /** Lets the server answer everything it was asked, and React finish. */
    async function answer() {
      await act(async () => { server.waiting.splice(0).forEach((resolve) => resolve()) })
      for (let i = 0; i < 3; i++) await t.settle()
    }
    const says = (name: string) => t.screen.queryByRole('button', { name }) !== null
    const level = () => (t.screen.getAllByRole('radio') as HTMLInputElement[]).find((radio) => radio.checked)?.value ?? 'nothing'
    return { ...server, t, field, button, write, answer, says, level }
  }

  /** An action left waiting would hold back those of every later check, so each check ends by answering everything. */
  const check = (name: string, run: (page: Page) => Promise<void>): Check => ({
    name,
    async run(t) {
      const page = setUp(t)
      try {
        await run(page)
      } finally {
        await page.answer()
        await page.answer()
      }
    },
  })

  return [
    check('Submit says “Sending…” until the server has answered', async ({ t, write, button, says, answer }) => {
      await write('Hooks', 'Rules and effects.')
      await t.user.click(button('Submit the proposal'))
      t.expect(says('Sending…'), 'The proposal is on its way, and the button does not say “Sending…”. useFormStatus tells a part that is inside the form, and not the one that renders it.')
      await answer()
      t.expect(says('Submit the proposal'), 'The server has answered, and the button does not say “Submit the proposal” again.')
    }),
    check('A second click does not send the proposal again', async ({ t, write, button, sent }) => {
      await write('Hooks', 'Rules and effects.')
      const send = button('Submit the proposal')
      await t.user.click(send)
      await t.user.click(send)
      t.expect(sent.length === 1, `Two clicks sent the proposal ${sent.length} times. While the form is pending, prevent the click.`)
    }),
    check('Save draft says “Saving…”, and sends nothing', async ({ t, write, button, says, sent, drafts }) => {
      await write('Hooks', 'Rules and effects.')
      await t.user.click(button('Save draft'))
      t.expect(drafts.length === 1 && sent.length === 0, `Save draft saved ${drafts.length} drafts and sent ${sent.length} proposals. It should save one, and send none.`)
      t.expect(says('Saving…'), 'The draft is being saved, and its button does not say “Saving…”.')
      t.expect(!says('Sending…'), 'Only a draft is being saved, and the other button says “Sending…”. The data of useFormStatus holds the name and value of the button that was pressed.')
    }),
    check('The text is gone once the proposal is sent, also after a draft', async ({ t, write, button, field, answer, sent }) => {
      await write('Hooks', 'Rules and effects.')
      await t.user.click(button('Save draft'))
      await answer()
      await write('Hooks in depth', 'Rules and effects.')
      await t.user.click(button('Submit the proposal'))
      await answer()
      t.expect(sent.at(-1)?.title === 'Hooks in depth', `The server received the title “${sent.at(-1)?.title ?? ''}” instead of “Hooks in depth”.`)
      const left = field('Title').value + field('Abstract').value
      t.expect(left === '', `The proposal is sent, and the form still holds “${left}”. Forget the draft when the proposal is sent.`)
    }),
    check('A saved draft stays in the form', async ({ t, write, button, field, answer }) => {
      await write('Hooks', 'Rules and effects.')
      await t.user.click(button('Save draft'))
      await answer()
      t.expect(field('Title').value === 'Hooks' && field('Abstract').value === 'Rules and effects.', `The draft is saved, and the form shows the title “${field('Title').value}” and the abstract “${field('Abstract').value}”. React puts every field back to its default after an action: make the saved draft that default.`)
    }),
    check('Start again empties the text, with no error in the console', async ({ t, write, button, field }) => {
      await write('Hooks', 'Rules and effects.')
      const errors: string[] = []
      const log = console.error
      console.error = (...words: unknown[]) => { errors.push(words.map(String).join(' ')) }
      try {
        await t.user.click(button('Start again'))
        await t.settle()
      } finally {
        console.error = log
      }
      t.expect(field('Title').value === '' && field('Abstract').value === '', `After Start again, the form still holds “${field('Title').value}”.`)
      t.expect(!errors.some((error) => error.includes('requestFormReset')), 'React wrote in the console that requestFormReset was called outside a transition or action. Call it inside startTransition.')
    }),
    check('The level and its length agree after the proposal is sent', async ({ t, write, button, field, answer, level }) => {
      await write('Hooks', 'Rules and effects.')
      await t.user.click(field('Advanced'))
      await t.user.click(button('Submit the proposal'))
      await answer()
      const length = t.shown('Advanced talks last 45 minutes.')
      t.expect(level() === 'Advanced' && length, `The speaker chose Advanced and sent the proposal. Now the form shows the level ${level()}, and ${length ? '“Advanced talks last 45 minutes.”' : 'not the length of an advanced talk'}. The reset puts a radio back to its default, whatever the state says: give it the level chosen as defaultChecked.`)
    }),
  ]
}
