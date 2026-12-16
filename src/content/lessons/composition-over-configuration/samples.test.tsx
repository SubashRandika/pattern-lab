import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { App as Buttons } from './samples/danger-button'
import { Dialog as Dialog1 } from './samples/dialog-1'
import { Dialog as Dialog2 } from './samples/dialog-2'
import { Dialog as Dialog3 } from './samples/dialog-3'
import { App as RenameLiveWithSwitches } from './samples/dialog-4'
import { App } from './samples/dialogs'
import { Dialog as KindDialog } from './samples/kind-prop'
import * as ChainRight from './samples/mistake-chain-right'
import * as ChainWrong from './samples/mistake-chain-wrong'
import { OrderStatus as ColoursRight } from './samples/mistake-colours-right'
import { OrderStatus as ColoursWrong } from './samples/mistake-colours-wrong'
import { DeleteProject as LostRight } from './samples/mistake-lost-right'
import { DeleteProject as LostWrong } from './samples/mistake-lost-wrong'
import { LeaveDialog as NameRight } from './samples/mistake-name-right'
import { LeaveDialog as NameWrong } from './samples/mistake-name-wrong'
import { Project as OpenRight } from './samples/mistake-open-right'
import { Project as OpenWrong } from './samples/mistake-open-wrong'
import { Dialog as Modal } from './samples/modal'
import { App as Spread } from './samples/question-spread'
import { SaveBar } from './samples/question-submit'
import { DeleteDialog as Recap } from './samples/recap'
import { RenameLiveDialog } from './samples/rename-live'

const none = () => {}
const box = (name: string) => screen.getByRole('textbox', { name })
const button = (name: string) => screen.getByRole('button', { name })

describe('the problem', () => {
  test.each([['1', Dialog1], ['2', Dialog2], ['3', Dialog3]])('dialog %s asks a simple question', async (_, Dialog) => {
    const confirm = vi.fn()
    render(<Dialog title="Publish?" text="Everyone will see it." confirmText="Publish" onConfirm={confirm} onClose={none} />)
    await userEvent.click(button('Publish'))
    expect(confirm).toHaveBeenCalledOnce()
  })
  test('the second one waits for the name', async () => {
    render(<Dialog2 title="Delete?" text="Gone for good." confirmText="Delete" typeToConfirm="Website" onConfirm={none} onClose={none} />)
    expect(button('Delete')).toBeDisabled()
    await userEvent.type(screen.getByRole('textbox'), 'Website')
    expect(button('Delete')).toBeEnabled()
  })
  test('the third one asks for a value, and can do without Cancel', async () => {
    const confirm = vi.fn()
    render(<Dialog3 title="Rename" confirmText="Rename" field="New name" hideCancel onConfirm={confirm} onClose={none} />)
    expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull()
    await userEvent.type(box('New name'), 'Shop')
    await userEvent.click(button('Rename'))
    expect(confirm).toHaveBeenCalledWith('Shop')
  })
  test('with both switches, typing in one box fills the other', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(none)
    render(<RenameLiveWithSwitches />)
    await userEvent.type(box('Type “Website”'), 'Website')
    expect(box('New name')).toHaveValue('Website')
    await userEvent.click(button('Rename'))
    expect(log).toHaveBeenCalledWith('Renamed to', 'Website')
    log.mockRestore()
  })
  test('the challenge starts from a working page', () => {
    render(<Starter />)
    expect(screen.getAllByRole('status')).toHaveLength(2)
    expect(screen.getByRole('alert')).toHaveTextContent('The photo was not sent.')
  })
})

describe('implementations', () => {
  test('a kind in one prop works, and its state starts empty for every kind', async () => {
    const rename = vi.fn()
    render(<KindDialog kind="rename" name="Website" onRename={rename} onClose={none} />)
    expect(button('Rename')).toBeDisabled()
    await userEvent.type(box('New name'), 'Shop')
    await userEvent.click(button('Rename'))
    expect(rename).toHaveBeenCalledWith('Shop')
  })
  test('each kind is a component of its own', async () => {
    render(<App />)
    await userEvent.click(button('Rename…'))
    await userEvent.clear(box('New name'))
    expect(button('Rename')).toBeDisabled()
    await userEvent.type(box('New name'), 'Shop')
    await userEvent.click(button('Rename'))
    expect(screen.getByRole('heading', { name: 'Shop' })).toBeVisible()
    await userEvent.click(button('Delete…'))
    expect(button('Delete')).toBeDisabled()
    await userEvent.type(box('Type “Shop”'), 'Shop')
    await userEvent.click(button('Delete'))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
  test('a new kind has two boxes, each with its own value', async () => {
    const rename = vi.fn()
    render(<RenameLiveDialog name="Website" onRename={rename} onClose={none} />)
    await userEvent.type(box('Type “Website”'), 'Website')
    expect(box('New name')).toHaveValue('')
    expect(button('Rename')).toBeDisabled()
    await userEvent.type(box('New name'), 'Shop')
    await userEvent.click(button('Rename'))
    expect(rename).toHaveBeenCalledWith('Shop')
  })
  test('a wrapped button keeps every ability but its tone', () => {
    render(<Buttons />)
    expect(button('Delete project')).toBeDisabled()
    expect(button('Delete project')).toHaveClass('button-danger')
    expect(button('Delete project')).toHaveAttribute('type', 'button')
  })
  describe('the modal', () => {
    // jsdom has no showModal. These do what a browser does with the attribute, and count the calls.
    const proto = HTMLDialogElement.prototype
    const showModal = vi.fn(function (this: HTMLDialogElement) { this.open = true })
    const closeModal = vi.fn(function (this: HTMLDialogElement) { this.open = false })
    beforeEach(() => void Object.assign(proto, { showModal, close: closeModal }))
    afterEach(() => { for (const name of ['showModal', 'close']) Reflect.deleteProperty(proto, name) })

    test('opens itself, has a name, and tells the page about Escape', () => {
      const close = vi.fn()
      const { unmount } = render(<Modal title="Delete Website?" onClose={close}><p>Really?</p></Modal>)
      expect(showModal).toHaveBeenCalledOnce()
      const dialog = screen.getByRole('dialog', { name: 'Delete Website?' })
      dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
      expect(close).toHaveBeenCalledOnce()
      unmount()
      expect(closeModal).toHaveBeenCalledOnce()
    })
  })
  test('the recap works', () => {
    render(<Recap name="Website" onDelete={none} />)
    expect(screen.getByRole('dialog', { name: 'Delete Website?' })).toBeVisible()
  })
})

describe('mistakes', () => {
  test.each([['many badges', ColoursWrong], ['one badge', ColoursRight]])('%s look the same', (_, OrderStatus) => {
    render(<OrderStatus status="late" />)
    expect(screen.getByText('Late')).toHaveClass('badge', 'red')
  })
  test.each([['that loses props deletes anyway', LostWrong, 1], ['that passes them on does not', LostRight, 0]])('a button %s', async (_, DeleteProject, deleted) => {
    const remove = vi.fn()
    render(<DeleteProject isOwner={false} onDelete={remove} />)
    await userEvent.click(button('Delete project'))
    expect(remove).toHaveBeenCalledTimes(deleted)
    expect(button('Delete project')).toHaveClass('danger')
  })
  test('a kind built on another kind says what the other one says', () => {
    const { unmount } = render(<ChainWrong.ArchiveDialog name="Website" onArchive={none} />)
    expect(screen.getByRole('dialog', { name: 'Archive Website?' })).toHaveTextContent('This cannot be undone.')
    unmount()
    render(<ChainRight.ArchiveDialog name="Website" onArchive={none} />)
    expect(screen.getByRole('dialog', { name: 'Archive Website?' })).toHaveTextContent('You can bring it back at any time.')
  })
  test.each([['that stays is ready to delete at once', OpenWrong, true], ['made each time starts empty', OpenRight, false]])('a dialog %s', async (_, Project, ready) => {
    render(<Project />)
    await userEvent.click(button('Delete…'))
    await userEvent.type(screen.getByRole('textbox'), 'Website')
    await userEvent.click(button('Cancel'))
    await userEvent.click(button('Delete…'))
    expect((button('Delete') as HTMLButtonElement).disabled).toBe(!ready)
  })
  test('a dialog that asks for a title always has a name', () => {
    const { unmount } = render(<NameWrong onLeave={none} />)
    expect(screen.getByRole('dialog')).not.toHaveAccessibleName()
    unmount()
    render(<NameRight onLeave={none} />)
    expect(screen.getByRole('dialog', { name: 'Leave without saving?' })).toBeVisible()
  })
})

describe('questions', () => {
  test('a later prop wins, so the caller can undo the choice', () => {
    render(<Spread />)
    expect(button('Delete')).toHaveClass('normal')
  })
  test('the submit button forgets that it is disabled', () => {
    render(<SaveBar saving />)
    expect(button('Save')).toBeEnabled()
    expect(button('Save')).toHaveAttribute('type', 'submit')
  })
})
