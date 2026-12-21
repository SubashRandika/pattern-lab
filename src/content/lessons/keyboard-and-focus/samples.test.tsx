import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest'
import { Board as EveryStop } from './samples/board-1'
import { Board as BoxWithFocus } from './samples/board-2'
import { Board } from './samples/board'
import { Toolbar } from './samples/toolbar'
import { Toolbar as Recap } from './samples/recap'
import { Toolbar as Forgets } from './samples/question-bug'
import { Page as OrderWrong } from './samples/mistake-order-wrong'
import { Page as OrderRight } from './samples/mistake-order-right'
import { Card as IdsWrong } from './samples/mistake-ids-wrong'
import { Card as IdsRight } from './samples/mistake-ids-right'
import { Board as AutoFocusWrong } from './samples/mistake-autofocus-wrong'
import { Board as AutoFocusRight } from './samples/mistake-autofocus-right'
import { FiltersPanel } from './samples/side-panel'
import { installDialog, pressEscape } from './samples/challenge/spec'
import { startTasks } from './samples/tasks'

let removeDialog = () => {}
beforeAll(() => { removeDialog = installDialog() })
afterAll(() => removeDialog())

const button = (name: string) => screen.getByRole('button', { name })
const card = (title: string) => screen.getByText(title).closest('article')
const focused = () => document.activeElement
/** The names of the elements that the Tab key reaches, in order. */
async function tabOrder(user: ReturnType<typeof userEvent.setup>, presses: number) {
  const names: string[] = []
  for (let i = 0; i < presses; i++) {
    await user.tab()
    names.push(focused()!.textContent!.trim())
  }
  return names
}

describe('the problem', () => {
  test('every tool is a stop, the box comes after every card, Escape does nothing, and Delete loses the focus', async () => {
    const user = userEvent.setup()
    render(<EveryStop />)
    expect(await tabOrder(user, 4)).toEqual(['Add a card', 'Only mine', 'Hide Done', 'Delete'])
    await user.click(button('Add a card'))
    expect(focused()).toBe(button('Add a card'))
    // From the button, the Title field is seven presses away: two tools and four cards come first.
    expect(await tabOrder(user, 7)).toEqual(['Only mine', 'Hide Done', 'Delete', 'Delete', 'Delete', 'Delete', ''])
    expect(focused()).toBe(screen.getByLabelText('Title'))
    await pressEscape(user)
    expect(screen.getByLabelText('Title')).toBeInTheDocument()
    await user.click(within(card('Fix the login page')!).getByRole('button', { name: 'Delete' }))
    expect(focused()).toBe(document.body)
  })

  test('a box that takes the focus lets Tab walk out of it, and Escape drops the focus to the top of the page', async () => {
    const user = userEvent.setup()
    render(<BoxWithFocus />)
    await user.click(button('Add a card'))
    expect(focused()).toBe(screen.getByLabelText('Title'))
    const box = screen.getByRole('dialog', { name: 'Add a card' })
    await user.tab()
    await user.tab()
    expect(focused()).toBe(button('Cancel'))
    await user.tab()
    expect(box.contains(focused())).toBe(false)
    await user.click(screen.getByLabelText('Title'))
    await pressEscape(user)
    expect(screen.queryByRole('dialog')).toBe(null)
    expect(focused()).toBe(document.body)
  })
})

describe('one stop for the toolbar', () => {
  const tools = ['Add a card', 'Only mine', 'Hide Done'].map((label) => ({ label, onClick: vi.fn() }))

  test('Tab reaches one tool; the arrows, Home and End move inside, and the arrows go round', async () => {
    const user = userEvent.setup()
    render(<><Toolbar label="Board" tools={tools} /><button type="button">After</button></>)
    expect(screen.getByRole('toolbar', { name: 'Board' })).toBeInTheDocument()
    expect(await tabOrder(user, 2)).toEqual(['Add a card', 'After'])
    await user.tab({ shift: true })
    for (const [key, name] of [['{ArrowRight}', 'Only mine'], ['{End}', 'Hide Done'], ['{ArrowRight}', 'Add a card'], ['{ArrowLeft}', 'Hide Done'], ['{Home}', 'Add a card']]) {
      await user.keyboard(key!)
      expect(focused()).toBe(button(name!))
    }
    await user.keyboard('{Enter}')
    expect(tools[0]!.onClick).toHaveBeenCalledTimes(1)
  })

  test('it remembers the tool the person was on: Tab out and Shift+Tab back lands on it', async () => {
    const user = userEvent.setup()
    render(<><Toolbar label="Board" tools={tools} /><button type="button">After</button></>)
    await user.tab()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    await user.tab()
    expect(focused()).toBe(button('After'))
    await user.tab({ shift: true })
    expect(focused()).toBe(button('Hide Done'))
    expect(button('Hide Done')).toHaveAttribute('tabindex', '0')
    expect(button('Add a card')).toHaveAttribute('tabindex', '-1')
  })

  test('a click makes the clicked tool the stop', async () => {
    const user = userEvent.setup()
    render(<><Toolbar label="Board" tools={tools} /><button type="button">After</button></>)
    await user.click(button('Only mine'))
    await user.click(button('After'))
    await user.tab({ shift: true })
    expect(focused()).toBe(button('Only mine'))
  })

  test('the recap: one stop, and the arrows stop at the ends', async () => {
    const user = userEvent.setup()
    render(<><Recap tools={['Add a card', 'Only mine', 'Hide Done']} /><button type="button">After</button></>)
    expect(await tabOrder(user, 2)).toEqual(['Add a card', 'After'])
    await user.tab({ shift: true })
    await user.keyboard('{ArrowLeft}')
    expect(focused()).toBe(button('Add a card'))
    await user.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')
    expect(focused()).toBe(button('Hide Done'))
    await user.tab()
    await user.tab({ shift: true })
    expect(focused()).toBe(button('Hide Done'))
  })

  test('the question: with tabIndex tied to the first tool, Shift+Tab always comes back to “Add a card”', async () => {
    const user = userEvent.setup()
    render(<><Forgets tools={['Add a card', 'Only mine', 'Hide Done']} /><button type="button">After</button></>)
    await user.tab()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(focused()).toBe(button('Hide Done'))
    await user.tab()
    await user.tab({ shift: true })
    expect(focused()).toBe(button('Add a card'))
  })
})

describe('the dialog', () => {
  test('showModal puts the focus in the Title field; Escape and Cancel give it back to the button', async () => {
    const user = userEvent.setup()
    render(<Board />)
    expect(screen.queryByRole('dialog')).toBe(null)
    await user.tab()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('dialog', { name: 'Add a card' })).toBeInTheDocument()
    expect(focused()).toBe(screen.getByLabelText('Title'))
    expect(screen.getByLabelText('Title')).toHaveAccessibleDescription('A few words: they are the card’s name.')
    await pressEscape(user)
    expect(screen.queryByRole('dialog')).toBe(null)
    expect(focused()).toBe(button('Add a card'))
    await user.keyboard('{Enter}')
    await user.click(button('Cancel'))
    expect(screen.queryByRole('dialog')).toBe(null)
    expect(focused()).toBe(button('Add a card'))
  })

  test('an empty title is not added', async () => {
    const user = userEvent.setup()
    render(<Board />)
    await user.click(button('Add a card'))
    await user.click(button('Add the card'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(startTasks.length)
  })
})

describe('the board', () => {
  test('a new card goes to its column and takes the focus, and the form is empty again', async () => {
    const user = userEvent.setup()
    render(<Board />)
    await user.click(button('Add a card'))
    await user.type(screen.getByLabelText('Title'), 'Book the venue')
    await user.selectOptions(screen.getByLabelText('Column'), 'Doing')
    await user.click(button('Add the card'))
    expect(screen.queryByRole('dialog')).toBe(null)
    expect(focused()).toBe(card('Book the venue'))
    expect(card('Book the venue')).toHaveAccessibleName('Book the venue')
    expect(card('Book the venue')!.closest('section')).toBe(screen.getByRole('heading', { name: 'Doing' }).closest('section'))
    await user.click(button('Add a card'))
    expect(screen.getByLabelText('Title')).toHaveValue('')
  })

  test('deleting moves the focus to the next card, to the one before when it was the last, then to the heading', async () => {
    const user = userEvent.setup()
    render(<Board start={[...startTasks, { id: 'bug', title: 'Answer the bug report', column: 'To do', mine: true }]} />)
    const remove = (title: string) => user.click(within(card(title)!).getByRole('button', { name: 'Delete' }))
    await remove('Fix the login page')
    expect(focused()).toBe(card('Answer the bug report'))
    await remove('Answer the bug report')
    expect(focused()).toBe(card('Write the release notes'))
    await remove('Write the release notes')
    expect(focused()).toBe(screen.getByRole('heading', { name: 'To do' }))
  })

  test('with Only mine pressed, the next card is the next one shown', async () => {
    const user = userEvent.setup()
    render(<Board start={[...startTasks, { id: 'bug', title: 'Answer the bug report', column: 'To do', mine: true }]} />)
    await user.click(button('Only mine'))
    expect(button('Only mine')).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByText('Fix the login page')).toBe(null)
    await user.click(within(card('Write the release notes')!).getByRole('button', { name: 'Delete' }))
    expect(focused()).toBe(card('Answer the bug report'))
  })

  test('Hide Done hides the column; every card and every Delete button has ids of its own', async () => {
    const user = userEvent.setup()
    render(<Board />)
    for (const task of startTasks) {
      expect(card(task.title)).toHaveAccessibleName(task.title)
      expect(within(card(task.title)!).getByRole('button', { name: 'Delete' })).toHaveAccessibleDescription(task.title)
    }
    const ids = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.id)
    expect(new Set(ids).size).toBe(startTasks.length)
    await user.click(button('Hide Done'))
    expect(screen.queryByRole('heading', { name: 'Done' })).toBe(null)
  })
})

describe('mistakes', () => {
  test('tabIndex above 0 puts the button before the whole page, and the rest after it', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<OrderWrong onAdd={vi.fn()} />)
    expect(await tabOrder(user, 4)).toEqual(['Add a card', 'Team board', 'My board', 'Only mine'])
    unmount()
    render(<OrderRight onAdd={vi.fn()} />)
    expect(await tabOrder(user, 4)).toEqual(['Team board', 'My board', 'Add a card', 'Only mine'])
  })

  test('an id written by hand is the same on every card, so every Delete button reads the first title', () => {
    const { unmount } = render(<>{startTasks.map((task) => <IdsWrong key={task.id} task={task} onDelete={vi.fn()} />)}</>)
    expect(within(card('Fix the login page')!).getByRole('button')).toHaveAccessibleDescription('Write the release notes')
    unmount()
    render(<>{startTasks.map((task) => <IdsRight key={task.id} task={task} onDelete={vi.fn()} />)}</>)
    expect(within(card('Fix the login page')!).getByRole('button')).toHaveAccessibleDescription('Fix the login page')
  })

  test('autoFocus in a column takes the focus on load, and again from the button when the column comes back', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<AutoFocusWrong />)
    expect(focused()).toBe(screen.getByLabelText('Quick add to Done'))
    await user.click(button('Hide Done'))
    await user.click(button('Hide Done'))
    expect(focused()).toBe(screen.getByLabelText('Quick add to Done'))
    unmount()
    render(<AutoFocusRight />)
    expect(focused()).toBe(document.body)
    await user.click(button('Hide Done'))
    await user.click(button('Hide Done'))
    expect(focused()).toBe(button('Hide Done'))
  })
})

describe('a panel out of view', () => {
  test('React writes inert while the panel is closed, and leaves it out when it is open', async () => {
    const user = userEvent.setup()
    render(<FiltersPanel><label>Due this week <input type="checkbox" /></label></FiltersPanel>)
    const panel = screen.getByRole('complementary', { name: 'Filters' })
    expect(panel).toHaveAttribute('inert', '')
    await user.click(button('Filters'))
    expect(panel).not.toHaveAttribute('inert')
    expect(button('Filters')).toHaveAttribute('aria-expanded', 'true')
  })
})
