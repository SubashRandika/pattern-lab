import { useState, type ComponentType, type ReactNode } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { CitySearch } from './samples/city-search'
import { TripPage } from './samples/city-field'
import { Combobox, Input, List, Option } from './samples/combobox'
import { Input as KeysRight } from './samples/mistake-keys-right'
import { Input as KeysWrong } from './samples/mistake-keys-wrong'
import { Search as NameRight } from './samples/mistake-name-right'
import { Search as NameWrong } from './samples/mistake-name-wrong'
import { TravelClass as SelectRight } from './samples/mistake-select-right'
import { TravelClass as SelectWrong } from './samples/mistake-select-wrong'
import { Size as UnseenRight } from './samples/mistake-unseen-right'
import { Size as UnseenWrong } from './samples/mistake-unseen-wrong'
import { List as WordsRight } from './samples/mistake-words-right'
import { List as WordsWrong } from './samples/mistake-words-wrong'
import { CityOption } from './samples/option-state'
import { PriceRange } from './samples/price-range'
import { Guests } from './samples/question-keys'
import { App as Recap } from './samples/recap'
import { CitySearch as Finished } from './samples/search-1'
import { StaffSearch as Overridden } from './samples/search-2'
import { StaffSearch as Rewritten } from './samples/search-3'
import { StaffSearch } from './samples/staff-search'
import { CitySearch as WithHook } from './samples/use-combobox'

const none = () => {}
const field = () => screen.getByRole('combobox')
const active = () => screen.getByRole('option', { selected: true })

/** A page that holds the text of a part under test. */
function Page({ Part, start = '' }: { Part: ComponentType<{ text: string; onTextChange: (text: string) => void }>; start?: string }) {
  const [text, setText] = useState(start)
  return <Part text={text} onTextChange={setText} />
}

describe('the problem', () => {
  test('the finished search works, and only looks one way', async () => {
    render(<Finished />)
    await userEvent.type(field(), 'l{ArrowDown}')
    expect(active()).toHaveTextContent('London United Kingdom')
    await userEvent.keyboard('{Enter}')
    expect(field()).toHaveValue('London')
  })
  test('overriding its styles hides the country, and nothing can add the code', async () => {
    render(<Overridden />)
    await userEvent.type(field(), 'l')
    expect(screen.getByText('Portugal')).not.toBeVisible()
    expect(screen.queryByText(/LIS/)).toBeNull()
  })
  test('written again, it has no keys and no roles', async () => {
    render(<Rewritten />)
    await userEvent.type(screen.getByRole('textbox'), 'l{ArrowDown}{Enter}')
    expect(screen.getByText('LIS Lisbon')).toBeVisible()
    expect(screen.getByRole('textbox')).toHaveValue('l')
    expect(screen.queryByRole('listbox')).toBeNull()
  })
  test('the challenge starts from a working page', async () => {
    render(<Starter />)
    await userEvent.click(screen.getByRole('button'))
    expect(screen.getAllByRole('menuitem')).toHaveLength(3)
  })
})

describe('the headless parts', () => {
  test.each([['the website', CitySearch, 'Lisbon, Portugal'], ['the staff tool', StaffSearch, 'LIS Lisbon'], ['the hook', WithHook, 'Lisbon']])('%s has the same behaviour', async (_, Search, option) => {
    render(<Search />)
    await userEvent.type(field(), 'l')
    expect(active()).toHaveTextContent(option)
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    expect(active()).toHaveTextContent(option)
    await userEvent.keyboard('{ArrowUp}{Enter}')
    expect(field()).toHaveValue('London')
    expect(field()).toHaveAttribute('aria-expanded', 'false')
  })
  test('the first arrow opens the list at its first option', async () => {
    render(<CitySearch />)
    await userEvent.type(field(), '{ArrowDown}')
    expect(screen.getAllByRole('option')).toHaveLength(5)
    expect(active()).toHaveTextContent('Athens')
  })
  test('Escape, leaving and choosing close it, and pressing the mouse does not', async () => {
    render(<><CitySearch /><button>Next</button></>)
    await userEvent.type(field(), 'l{Escape}')
    expect(screen.queryByRole('listbox')).toBeNull()
    await userEvent.type(field(), 'o')
    await userEvent.tab()
    expect(screen.queryByRole('listbox')).toBeNull()

    await userEvent.clear(field())
    await userEvent.type(field(), 'os')
    await userEvent.pointer({ keys: '[MouseLeft>]', target: active() })
    expect(active()).toBeVisible()
    expect(field()).toHaveFocus()
    await userEvent.click(active())
    expect(field()).toHaveValue('Oslo')
  })
  test('a list that gets shorter keeps an active option', async () => {
    const choose = vi.fn()
    const search = (options: string[]) => (
      <Combobox options={options} text="" onTextChange={choose}><Input /><List>{options.map((name, i) => <Option key={name} index={i}>{name}</Option>)}</List></Combobox>
    )
    const { rerender } = render(search(['Athens', 'Lisbon', 'London']))
    await userEvent.type(field(), '{ArrowDown}{ArrowUp}')
    expect(active()).toHaveTextContent('London')
    rerender(search(['Athens']))
    expect(active()).toHaveTextContent('Athens')
    await userEvent.keyboard('{Enter}')
    expect(choose.mock.calls).toEqual([['Athens']])
    rerender(search([]))
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')
    expect(choose).toHaveBeenCalledOnce()
    rerender(search(['Oslo']))
    expect(active()).toHaveTextContent('Oslo')
  })
  test('Enter does not choose while a word is being composed', () => {
    render(<CitySearch />)
    fireEvent.change(field(), { target: { value: 'l' } })
    fireEvent.keyDown(field(), { key: 'Enter', isComposing: true })
    expect(field()).toHaveValue('l')
    fireEvent.keyDown(field(), { key: 'Enter' })
    expect(field()).toHaveValue('Lisbon')
  })
  test('the page can stop a key', async () => {
    render(<Combobox options={['Athens', 'Lisbon']} text="" onTextChange={none}><Input onKeyDown={(event) => event.preventDefault()} /><OpenState /></Combobox>)
    await userEvent.type(field(), '{ArrowDown}')
    expect(screen.queryByRole('listbox')).toBeNull()
  })
  test('in a closed field, Enter still reaches the form', () => {
    render(<CitySearch />)
    expect(fireEvent.keyDown(field(), { key: 'Enter' })).toBe(true)
    expect(fireEvent.keyDown(field(), { key: 'ArrowDown' })).toBe(false)
  })
  test('a part outside Combobox says what is wrong', () => {
    vi.spyOn(console, 'error').mockImplementation(none)
    expect(() => render(<Input />)).toThrow('This part must be inside Combobox')
  })
  test('the parts bring no class, no style and no text', async () => {
    const { container } = render(<Combobox options={['Athens']} text="" onTextChange={none}><Input /><List><Option index={0} /></List></Combobox>)
    await userEvent.type(field(), '{ArrowDown}')
    expect(screen.getByRole('option')).toBeInTheDocument()
    expect(container).toHaveTextContent(/^$/)
    expect(container.querySelector('[class], [style]')).toBeNull()
  })
})

describe('implementations', () => {
  test('a look can be a function of the state', async () => {
    render(<Combobox options={['Athens', 'Lisbon']} text="" onTextChange={none}><Input /><List><CityOption index={0} name="Athens" /><CityOption index={1} name="Lisbon" /></List></Combobox>)
    await userEvent.type(field(), '{ArrowDown}{ArrowDown}')
    expect(screen.getAllByRole('option').map((option) => option.className)).toEqual(['city', 'city chosen'])
  })
  test('the product dresses the parts once, and the fields are apart', async () => {
    render(<TripPage />)
    await userEvent.type(screen.getByRole('combobox', { name: 'To' }), 'ma')
    expect(active()).toHaveTextContent('Madrid Spain')
    expect(active()).toHaveClass('result')
    await userEvent.keyboard('{Enter}')
    expect(screen.getByRole('combobox', { name: 'To' })).toHaveValue('Madrid')
    expect(screen.getByRole('combobox', { name: 'From' })).toHaveValue('Oslo')
  })
  describe('the slider of Radix UI', () => {
    beforeAll(() => { vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} }) })
    test('has two handles with names, and keys for both', async () => {
      const choose = vi.fn()
      render(<PriceRange max={500} onChoose={choose} />)
      const [lowest, highest] = ['Lowest price', 'Highest price'].map((name) => screen.getByRole('slider', { name }))
      lowest!.focus()
      await userEvent.keyboard('{ArrowRight}')
      expect(screen.getByText('€60 to €200 a night')).toBeVisible()
      highest!.focus()
      await userEvent.keyboard('{ArrowLeft}')
      expect(choose).toHaveBeenLastCalledWith(60, 190)
    })
  })
  test('the recap works', async () => {
    render(<Recap />)
    await userEvent.type(screen.getByRole('combobox', { name: 'Where to?' }), '{ArrowDown}{ArrowDown}{Enter}')
    expect(field()).toHaveValue('London')
  })
})

describe('mistakes', () => {
  const empty = (children: ReactNode) => <Combobox options={[]} text="x" onTextChange={none}>{children}</Combobox>
  test('one part speaks English, and the other takes the words of the page', () => {
    const { unmount } = render(empty(<WordsWrong count={0}>{null}</WordsWrong>))
    expect(screen.getByText('No results found')).toBeVisible()
    unmount()
    render(empty(<WordsRight count={0} empty={<p>Nada encontrado</p>} />))
    expect(screen.getByText('Nada encontrado')).toBeVisible()
  })
  test.each([['replaces', KeysWrong, 'false'], ['is called beside', KeysRight, 'true']])('the handler of the page %s the one of the part', async (_, Part, open) => {
    const pressed = vi.fn()
    render(<Combobox options={['Athens']} text="" onTextChange={none}><Part onKeyDown={(event) => pressed(event.key)} /><OpenState /></Combobox>)
    await userEvent.type(field(), '{ArrowDown}')
    expect(pressed).toHaveBeenCalledWith('ArrowDown')
    expect(screen.queryByRole('listbox') !== null).toBe(open === 'true')
  })
  test('without a look, the active option cannot be told apart', async () => {
    const { unmount } = render(<Page Part={UnseenWrong} />)
    const backgrounds = async () => {
      await userEvent.type(field(), '{ArrowDown}{ArrowDown}')
      return screen.getAllByRole('option').map((option) => getComputedStyle(option).backgroundColor)
    }
    const [cabin, large] = await backgrounds()
    expect(cabin).toBe(large)
    expect(active()).toHaveTextContent('Large')
    unmount()
    render(<Page Part={UnseenRight} />)
    const [plain, chosen] = await backgrounds()
    expect(chosen).not.toBe(plain)
  })
  test('a picture gives no name', () => {
    const { unmount } = render(<Page Part={NameWrong} />)
    expect(field()).toHaveAccessibleName('')
    unmount()
    render(<Page Part={NameRight} />)
    expect(field()).toHaveAccessibleName('Where to?')
  })
  test('the browser does it with one element', async () => {
    const change = vi.fn()
    const { unmount } = render(<SelectWrong value="Economy" onChange={change} />)
    await userEvent.type(field(), '{ArrowDown}{ArrowDown}{Enter}')
    expect(change).toHaveBeenLastCalledWith('Business')
    unmount()
    render(<SelectRight value="Economy" onChange={change} />)
    const select = screen.getByRole('combobox', { name: 'Class' })
    expect(within(select).getAllByRole('option')).toHaveLength(3)
    await userEvent.selectOptions(select, 'First')
    expect(change).toHaveBeenLastCalledWith('First')
  })
})

const OpenState = () => <List aria-label="Open" />

test('question: the arrow keys no longer change the number of guests', async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(none)
  const change = vi.fn()
  render(<Guests guests={2} onGuestsChange={change} />)
  await userEvent.type(screen.getByRole('spinbutton', { name: 'Guests' }), '{ArrowUp}')
  expect(log).toHaveBeenCalledWith('ArrowUp')
  expect(change).not.toHaveBeenCalled()
})
