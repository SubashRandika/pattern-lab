import type { Check } from '@/content/challenge'
import type * as Parts from './solution/notice'

const nothing = () => {}

export default function checks({ Notice, ErrorNotice, UndoNotice }: typeof Parts): Check[] {
  return [
    {
      name: 'Shows whatever the page puts in a notice',
      run({ render, screen, within, expect }) {
        render(<Notice onClose={nothing}><p>Saved as <a href="#plan">plan.pdf</a></p></Notice>)
        const notice = screen.queryByRole('status')
        expect(notice !== null, 'An ordinary notice should keep the role “status”.')
        expect(within(notice!).queryByRole('link', { name: 'plan.pdf' }) !== null, 'What the page writes between the tags of Notice should be in it.')
      },
    },
    {
      name: 'Can be closed, whatever its kind',
      async run({ render, screen, user, expect }) {
        const closed: string[] = []
        render(
          <>
            <Notice onClose={() => closed.push('notice')}>Saved</Notice>
            <ErrorNotice onRetry={nothing} onClose={() => closed.push('error')}>Not sent</ErrorNotice>
            <UndoNotice onUndo={nothing} onClose={() => closed.push('undo')}>Moved</UndoNotice>
          </>,
        )
        const buttons = screen.queryAllByRole('button', { name: 'Close' })
        expect(buttons.length === 3, 'Every notice should have one button called “Close”.')
        for (const button of buttons) await user.click(button)
        expect(closed.join() === 'notice,error,undo', 'The Close button of each notice should call its own onClose, once.')
      },
    },
    {
      name: 'Announces an error as an alert, and only as that',
      run({ render, screen, within, expect }) {
        render(<ErrorNotice onRetry={nothing} onClose={nothing}><p>The photo was not sent.</p></ErrorNotice>)
        const alert = screen.queryByRole('alert')
        expect(alert !== null, 'An error notice should have the role “alert”.')
        expect(within(alert!).queryByText('The photo was not sent.') !== null, 'The content of the error should be inside the alert.')
        expect(screen.queryByRole('status') === null, 'The error is a “status” as well. Give Notice another role, rather than putting one inside the other.')
      },
    },
    {
      name: 'Tries again, and stays',
      async run({ render, screen, user, expect }) {
        const calls: string[] = []
        render(<ErrorNotice onRetry={() => calls.push('retry')} onClose={() => calls.push('close')}>Not sent</ErrorNotice>)
        const retry = screen.queryByRole('button', { name: 'Try again' })
        expect(retry !== null, 'An error notice needs a button called “Try again”.')
        await user.click(retry!)
        expect(calls.join() === 'retry', 'A click on “Try again” should call onRetry once. The notice stays, because the second try can fail too.')
      },
    },
    {
      name: 'Undoes, and then closes',
      async run({ render, screen, user, expect }) {
        const calls: string[] = []
        render(<UndoNotice onUndo={() => calls.push('undo')} onClose={() => calls.push('close')}>Moved</UndoNotice>)
        const undo = screen.queryByRole('button', { name: 'Undo' })
        expect(undo !== null, 'An undo notice needs a button called “Undo”.')
        await user.click(undo!)
        expect(calls.join() === 'undo,close', 'A click on “Undo” should call onUndo, and then onClose.')
      },
    },
    {
      name: 'Knows nothing about its kinds',
      run({ render, screen, expect }) {
        const oldSwitches = { text: 'Old', isError: true, onRetry: nothing, onUndo: nothing }
        const Plain = Notice as unknown as (props: Record<string, unknown>) => ReturnType<typeof Notice>
        render(<Plain onClose={nothing} {...oldSwitches}>Saved</Plain>)
        expect(screen.queryByRole('alert') === null, 'Notice still reads isError. Let ErrorNotice say that it is an alert.')
        expect(screen.queryAllByRole('button').length === 1, 'Notice still draws the buttons of its kinds. Let each kind bring its own.')
      },
    },
    {
      name: 'Passes on what it does not know',
      run({ render, expect }) {
        render(
          <>
            <Notice id="saved" onClose={nothing}>Saved</Notice>
            <UndoNotice id="moved" onUndo={nothing} onClose={nothing}>Moved</UndoNotice>
            <ErrorNotice id="failed" onRetry={nothing} onClose={nothing}>Not sent</ErrorNotice>
          </>,
        )
        const missing = ['saved', 'moved', 'failed'].filter((id) => document.getElementById(id) === null)
        expect(missing.length === 0, 'An id given to any of the notices should be on its element. Pass on every prop that you do not use.')
      },
    },
  ]
}
