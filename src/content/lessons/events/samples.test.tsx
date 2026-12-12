import { createEvent, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { Menu } from './samples/menu-keys'
import { Photos as CallRight } from './samples/mistake-call-right'
import { Photos as CallWrong } from './samples/mistake-call-wrong'
import { Info as HoverRight } from './samples/mistake-hover-right'
import { Info as HoverWrong } from './samples/mistake-hover-wrong'
import { Order as LeakRight } from './samples/mistake-leak-right'
import { Order as LeakWrong } from './samples/mistake-leak-wrong'
import { Photos as ListRight } from './samples/mistake-list-right'
import { Photos as ListWrong } from './samples/mistake-list-wrong'
import { Download as StopRight } from './samples/mistake-stop-right'
import { Download as StopWrong } from './samples/mistake-stop-wrong'
import { Filter as TargetRight } from './samples/mistake-target-right'
import { Filter as TargetWrong } from './samples/mistake-target-wrong'
import { Photos } from './samples/photos'
import { Frame } from './samples/question-order'
import { Find, Overlay } from './samples/recap'
import { Rename } from './samples/rename'
import { Rename as Rename1 } from './samples/rename-1'
import { Page as Rename2 } from './samples/rename-2'
import { Rename as Rename3 } from './samples/rename-3'
import { Photo } from './samples/stars'
import { Search } from './samples/typed'

const click = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))

/** Fires the event, and says whether the browser would still do what it usually does. */
function browserGoesOn(kind: 'submit' | 'click', element: HTMLElement) {
  const event = createEvent[kind](element, { cancelable: true })
  fireEvent(element, event)
  return !event.defaultPrevented
}
/** The simulated browser cannot load pages. This keeps it from trying, after React’s handlers are done. */
const noLoading = () => {
  const stop = (event: Event) => event.preventDefault()
  window.addEventListener('submit', stop)
  return () => window.removeEventListener('submit', stop)
}

describe('the problem', () => {
  test('1: a click into the field closes the dialog', async () => {
    const close = vi.fn()
    render(<Rename1 close={close} />)
    await userEvent.click(screen.getByRole('textbox'))
    expect(close).toHaveBeenCalled()
  })
  test('2: the menu never hears of clicks in the dialog', async () => {
    render(<Rename2 />)
    await userEvent.click(screen.getByRole('textbox'))
    expect(screen.getByText('The menu is open')).toBeVisible()
    await userEvent.click(screen.getByRole('main'))
    expect(screen.queryByText('The menu is open')).toBeNull()
  })
  test('3: the title is saved, and the browser loads the page', () => {
    const save = vi.fn()
    const { container } = render(<Rename3 save={save} />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Sea' } })
    expect(browserGoesOn('submit', container.querySelector('form')!)).toBe(true)
    expect(save).toHaveBeenCalledWith('Sea')
  })
})

describe('what the lesson says about events', () => {
  test('handlers run from the inside to the outside', async () => {
    const log = vi.fn()
    render(<Frame log={log} />)
    await click('Like')
    expect(log.mock.calls.flat()).toEqual(['button', 'photo', 'frame'])
  })
  test('React renders once, after the last handler', async () => {
    const log: string[] = []
    function Counter() {
      const [count, setCount] = useState(0)
      log.push(`render ${count}`)
      const add = (name: string) => () => { log.push(name); setCount((c) => c + 1) }
      return <div onClick={add('outer')}><p onClick={add('middle')}><button onClick={add('inner')}>Add</button></p></div>
    }
    render(<Counter />)
    await click('Add')
    expect(log).toEqual(['render 0', 'inner', 'middle', 'outer', 'render 3'])
  })
})

describe('implementations', () => {
  test('handlers with and without an argument', async () => {
    render(<Photos />)
    await click('Harbour')
    expect(screen.getByText('Chosen: Harbour')).toBeVisible()
    await click('Clear')
    expect(screen.getByText('Chosen: none')).toBeVisible()
  })
  test('stars pass on a number', async () => {
    render(<Photo />)
    await click('2 of 3 stars')
    expect(screen.getByText('You gave it 2')).toBeVisible()
  })
  test('the typed search clears on Escape, and finds on Enter without loading the page', async () => {
    const find = vi.fn()
    const { container } = render(<Search find={find} />)
    const field = screen.getByRole('textbox')
    await userEvent.type(field, 'sea{Escape}')
    expect(field).toHaveValue('')
    await userEvent.type(field, 'sky{Enter}')
    expect(find.mock.calls).toEqual([['sky']])
    expect(browserGoesOn('submit', container.querySelector('form')!)).toBe(false)
  })
  test('the finished dialog closes outside and on Escape, and saves on Enter', async () => {
    const save = vi.fn()
    const close = vi.fn()
    const { container } = render(<Rename save={save} close={close} />)
    await userEvent.type(screen.getByRole('textbox'), 'Sea{Enter}')
    expect(save.mock.calls).toEqual([['Sea']])
    expect(close).not.toHaveBeenCalled()
    await userEvent.keyboard('{Escape}')
    expect(close).toHaveBeenCalledTimes(1)
    await userEvent.click(container.firstElementChild!)
    expect(close).toHaveBeenCalledTimes(2)
    await click('Cancel')
    expect(close).toHaveBeenCalledTimes(3)
    expect(save).toHaveBeenCalledOnce()
  })
  test('arrow keys move through the menu from any item', async () => {
    render(<Menu items={['Open', 'Rename', 'Delete']} />)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    expect(screen.getByRole('button', { name: 'Rename' })).toHaveFocus()
  })
  test('the recap works', async () => {
    const close = vi.fn()
    const find = vi.fn()
    const { container } = render(<Overlay close={close}><Find find={find} /></Overlay>)
    await click('Find')
    expect(find).toHaveBeenCalledWith('sunset')
    expect(close).not.toHaveBeenCalled()
    await userEvent.click(container.firstElementChild!)
    expect(close).toHaveBeenCalledOnce()
  })
  test('the challenge starts with a field that sends the form on Enter', async () => {
    const restore = noLoading()
    render(<Starter />)
    await userEvent.type(screen.getByRole('textbox'), 'sun{Enter}')
    restore()
    expect(screen.getByText('Times a browser would have sent this form: 1')).toBeVisible()
  })
})

describe('mistakes', () => {
  test.each([['a call removes everything at once', CallWrong, ['Sunset', 'Harbour']], ['a function waits for the click', CallRight, []]])('%s', (_, List, removed) => {
    const remove = vi.fn()
    render(<List photos={['Sunset', 'Harbour']} remove={remove} />)
    expect(remove.mock.calls.flat()).toEqual(removed)
  })
  test.each([['target is the word', TargetWrong, undefined], ['currentTarget is the button', TargetRight, 'sepia']])('%s', async (_, Filter, value) => {
    const choose = vi.fn()
    render(<Filter choose={choose} />)
    await userEvent.click(screen.getByText('Sepia'))
    expect(choose).toHaveBeenLastCalledWith(value)
    await userEvent.click(screen.getByRole('button'))
    expect(choose).toHaveBeenLastCalledWith('sepia')
  })
  test.each([['stopPropagation lets the browser follow the link', StopWrong, true], ['preventDefault does not', StopRight, false]])('%s', (_, Download, follows) => {
    const ask = vi.fn()
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<Download ask={ask} />)
    expect(browserGoesOn('click', screen.getByRole('link'))).toBe(follows)
    expect(ask).toHaveBeenCalledOnce()
  })
  test.each([['only for the mouse', HoverWrong, false], ['for the keyboard too', HoverRight, true]])('an explanation %s', async (_, Info, forKeyboard) => {
    render(<Info />)
    await userEvent.tab()
    expect(screen.getByRole('button')).toHaveFocus()
    expect(screen.queryByText(/long side/) !== null).toBe(forKeyboard)
    if (forKeyboard) expect(screen.getByRole('button')).toHaveAccessibleDescription('The long side, in pixels')
    await userEvent.hover(screen.getByRole('button'))
    expect(screen.getByText(/long side/)).toBeVisible()
  })
  test.each([['one handler for the list', ListWrong, false], ['a button in each row', ListRight, true]])('%s opens the photo, and only buttons can be reached with Tab', async (_, List, reached) => {
    const open = vi.fn()
    render(<List photos={['Sunset']} open={open} />)
    await userEvent.click(screen.getByText('Sunset'))
    expect(open).toHaveBeenCalledWith('Sunset')
    ;(document.activeElement as HTMLElement).blur()
    await userEvent.tab()
    expect(document.activeElement === screen.getByText('Sunset')).toBe(reached)
  })
  test.each([['the event', LeakWrong], ['the size', LeakRight]])('passing on %s works for now', async (_, Order) => {
    render(<Order />)
    await userEvent.selectOptions(screen.getByRole('combobox'), 'Large')
    expect(screen.getByText('You order: Large')).toBeVisible()
  })
})

test('Enter in a field clicks the button of the form too, and the form is still sent', async () => {
  const restore = noLoading()
  const clicked = vi.fn()
  const sent = vi.fn()
  render(<form onSubmit={sent}><input /><button onClick={clicked}>Save</button></form>)
  await userEvent.type(screen.getByRole('textbox'), 'a{Enter}')
  expect(clicked).toHaveBeenCalledOnce()
  expect(sent).toHaveBeenCalledOnce()
  restore()
})
