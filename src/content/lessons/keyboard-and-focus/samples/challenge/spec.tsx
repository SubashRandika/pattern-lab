import type { UserEvent } from '@testing-library/user-event'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/board'

/**
 * jsdom has no `showModal`. Where it is missing, this does what Edge does, and a real browser keeps its own:
 * `showModal` opens the dialog and puts the focus on the first control inside, and `close` gives the focus back to the
 * element that had it. Returns a function that takes it away.
 */
export function installDialog(): () => void {
  const proto = HTMLDialogElement.prototype as Partial<Pick<HTMLDialogElement, 'showModal' | 'close'>>
  if (typeof proto.showModal === 'function') return () => {}
  const openers = new WeakMap<HTMLDialogElement, Element | null>()
  const controls = 'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])'
  proto.showModal = function (this: HTMLDialogElement) {
    if (this.open) return
    openers.set(this, document.activeElement)
    this.setAttribute('open', '')
    this.dataset.modal = ''
    this.querySelector<HTMLElement>(controls)?.focus()
  }
  proto.close = function (this: HTMLDialogElement) {
    if (!this.open) return
    this.removeAttribute('open')
    delete this.dataset.modal
    const opener = openers.get(this)
    if (opener instanceof HTMLElement) opener.focus()
    setTimeout(() => this.dispatchEvent(new Event('close')))
  }
  return () => {
    delete proto.showModal
    delete proto.close
  }
}

/** Whether the dialog was opened with `showModal`. The stand-in marks it, because jsdom knows no `:modal`. */
const isModal = (dialog: HTMLDialogElement) => dialog.open && (dialog.dataset.modal !== undefined || dialog.matches(':modal'))

/**
 * Presses Escape. A browser cancels the modal dialog on top only for a real key, never for one sent by a script,
 * so after the page has heard the key, this does what the browser would: unless the page prevented it, `cancel`, then `close`.
 */
export async function pressEscape(user: UserEvent) {
  let prevented = false
  const heard = (event: KeyboardEvent) => { prevented = event.defaultPrevented }
  document.addEventListener('keydown', heard)
  await user.keyboard('{Escape}')
  document.removeEventListener('keydown', heard)
  const top = [...document.querySelectorAll('dialog')].filter(isModal).at(-1)
  if (top && !prevented && top.dispatchEvent(new Event('cancel', { cancelable: true }))) top.close()
}

type Task = Solution.Task
const start: Task[] = [
  { id: 'notes', title: 'Write the release notes', column: 'To do', mine: true },
  { id: 'login', title: 'Fix the login page', column: 'To do', mine: false },
  { id: 'bug', title: 'Answer the bug report', column: 'To do', mine: true },
  { id: 'day', title: 'Plan the team day', column: 'Doing', mine: true },
  { id: 'logo', title: 'Update the logo', column: 'Done', mine: false },
]
const tools = ['Add a card', 'Only mine', 'Hide Done']

export default function checks({ Board }: typeof Solution): Check[] {
  function setUp(t: CheckTools) {
    installDialog()
    t.render(<Board start={start} />)
    const button = (name: string) => t.screen.getByRole('button', { name })
    /** The name of the element that has the focus, as a learner would describe it. */
    const focused = () => {
      const element = document.activeElement
      if (!element || element === document.body) return 'nothing: it fell to the top of the page'
      return `“${(element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 40)}”`
    }
    const card = (title: string) => t.screen.getByText(title).closest('article')
    /** The text of the elements an attribute points to, by id. */
    const pointedTo = (element: Element | null, attribute: string) => (element?.getAttribute(attribute) ?? '').split(' ')
      .map((id) => (id ? document.getElementById(id)?.textContent ?? '' : '')).join(' ').trim()
    async function openDialog() {
      await t.user.tab()
      await t.user.keyboard('{Enter}')
    }
    const dialogOpen = () => t.screen.queryByRole('dialog') !== null
    return { button, focused, card, pointedTo, openDialog, dialogOpen }
  }

  return [
    {
      name: 'The toolbar is one stop of the Tab key',
      async run(t) {
        const { button, focused } = setUp(t)
        t.expect(t.screen.queryByRole('toolbar', { name: 'Board' }) !== null, 'Put the three tools in an element with role="toolbar" and aria-label="Board", so that a screen reader says how to move inside it.')
        await t.user.tab()
        t.expect(document.activeElement === button('Add a card'), `The first press of Tab reached ${focused()}. It should reach “Add a card”.`)
        await t.user.tab()
        const inside = tools.some((name) => document.activeElement === button(name))
        t.expect(!inside, `The second press of Tab reached ${focused()}, still in the toolbar. The toolbar is one stop: give tabIndex={0} to one tool and tabIndex={-1} to the others.`)
      },
    },
    {
      name: 'The arrows, Home and End move inside the toolbar',
      async run(t) {
        const { button, focused } = setUp(t)
        await t.user.tab()
        for (const [key, name] of [['{ArrowRight}', 'Only mine'], ['{ArrowRight}', 'Hide Done'], ['{ArrowLeft}', 'Only mine'], ['{Home}', 'Add a card'], ['{End}', 'Hide Done']] as const) {
          await t.user.keyboard(key)
          t.expect(document.activeElement === button(name), `After ${key.slice(1, -1)}, the focus should be on “${name}”, and it is on ${focused()}.`)
        }
      },
    },
    {
      name: '“Add a card” opens a dialog, with the focus in its Title field',
      async run(t) {
        const { focused, openDialog, dialogOpen } = setUp(t)
        await openDialog()
        t.expect(dialogOpen(), '“Add a card” should open a dialog: the browser’s <dialog>, opened with showModal().')
        t.expect(document.activeElement === t.screen.getByLabelText('Title'), `The dialog is open, and the focus is on ${focused()}. Put it in the Title field, where the person starts.`)
      },
    },
    {
      name: 'Escape and Cancel give the focus back to “Add a card”',
      async run(t) {
        const { button, focused, openDialog, dialogOpen } = setUp(t)
        await openDialog()
        t.expect(dialogOpen(), '“Add a card” should open a dialog, which Escape and Cancel then close: the browser’s <dialog>, opened with showModal().')
        await pressEscape(t.user)
        t.expect(!dialogOpen(), 'Escape should close the dialog.')
        t.expect(document.activeElement === button('Add a card'), `After Escape, the focus is on ${focused()}. Give it back to “Add a card”, which opened the dialog.`)
        await t.user.keyboard('{Enter}')
        await t.user.click(button('Cancel'))
        t.expect(!dialogOpen() && document.activeElement === button('Add a card'), `After Cancel, the focus is on ${focused()}. Give it back to “Add a card”.`)
      },
    },
    {
      name: 'A new card takes the focus',
      async run(t) {
        const { button, card, focused, openDialog } = setUp(t)
        await openDialog()
        await t.user.type(t.screen.getByLabelText('Title'), 'Book the venue')
        await t.user.click(button('Add the card'))
        t.expect(t.screen.queryByText('Book the venue') !== null, 'After “Add the card”, the card “Book the venue” should be on the board.')
        t.expect(document.activeElement === card('Book the venue'), `The new card is on the board, and the focus is on ${focused()}. Move it to the card, so the person can go on from there.`)
      },
    },
    {
      name: 'Deleting a card moves the focus to the next card, or to the column’s heading',
      async run(t) {
        const { card, focused } = setUp(t)
        const remove = (title: string) => t.user.click(t.within(card(title)!).getByRole('button', { name: 'Delete' }))
        await remove('Fix the login page')
        t.expect(document.activeElement === card('Answer the bug report'), `After deleting “Fix the login page”, the focus is on ${focused()}. Move it to the next card, “Answer the bug report”.`)
        await remove('Answer the bug report')
        t.expect(document.activeElement === card('Write the release notes'), `“Answer the bug report” was the last card of To do. After deleting it, move the focus to the one before, “Write the release notes”, and not to ${focused()}.`)
        await remove('Write the release notes')
        t.expect(document.activeElement === t.screen.getByRole('heading', { name: 'To do' }), `To do has no card left, and the focus is on ${focused()}. Move it to the column’s heading, “To do”, with tabIndex={-1} so that it can take the focus.`)
      },
    },
    {
      name: 'Labels and descriptions are linked with ids from useId',
      async run(t) {
        const { card, pointedTo, openDialog } = setUp(t)
        for (const { title } of start) {
          const deleteButton = t.within(card(title)!).getByRole('button', { name: 'Delete' })
          const read = pointedTo(deleteButton, 'aria-describedby')
          t.expect(read === title, `The Delete button of “${title}” is described as “${read}”. Point aria-describedby to its own card’s title, with an id from useId: an id written by hand is the same on every card.`)
        }
        await openDialog()
        const dialog = t.screen.queryByRole('dialog')
        t.expect(pointedTo(dialog, 'aria-labelledby') === 'Add a card', 'Name the dialog by its heading: aria-labelledby with the heading’s id.')
        const hint = pointedTo(t.screen.getByLabelText('Title'), 'aria-describedby')
        t.expect(hint === 'A few words: they are the card’s name.', 'Point the Title field to its hint, “A few words: they are the card’s name.”, with aria-describedby.')
      },
    },
  ]
}
