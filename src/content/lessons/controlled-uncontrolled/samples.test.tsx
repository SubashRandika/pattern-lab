import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { AddressForm } from './samples/address-form'
import { App as Starter } from './samples/challenge/starter/app'
import { Products } from './samples/filters'
import { ReviewForm as Form1 } from './samples/form-1'
import { ReviewForm as Form2 } from './samples/form-2'
import { ReviewForm as Form3 } from './samples/form-3'
import { Contact as AllRight } from './samples/mistake-all-right'
import { Contact as AllWrong } from './samples/mistake-all-wrong'
import { Player as CopyRight } from './samples/mistake-copy-right'
import { Player as CopyWrong } from './samples/mistake-copy-wrong'
import { EditUser as DefaultRight } from './samples/mistake-default-right'
import { EditUser as DefaultWrong } from './samples/mistake-default-wrong'
import { City as FrozenRight } from './samples/mistake-frozen-right'
import { City as FrozenWrong } from './samples/mistake-frozen-wrong'
import { Phone as RefuseRight } from './samples/mistake-refuse-right'
import { Phone as RefuseWrong } from './samples/mistake-refuse-wrong'
import { City as SwitchRight } from './samples/mistake-switch-right'
import { City as SwitchWrong } from './samples/mistake-switch-wrong'
import { Volume } from './samples/question-zero'
import { App as Both, Rating } from './samples/rating'
import { App as Controlled } from './samples/rating-controlled'
import { App as Own } from './samples/rating-own'
import { simple } from './samples/rating-typed'
import { App as Recap } from './samples/recap'

const click = (name: string) => userEvent.click(screen.getByRole('button', { name }))
const box = () => screen.getByRole<HTMLInputElement>('textbox')
const lit = () => screen.getAllByRole('button', { name: '★' }).filter((star) => star.getAttribute('aria-pressed') === 'true').length
const pressed = (within_: HTMLElement) => within(within_).queryAllByRole('button', { pressed: true }).map((b) => b.textContent)
const star = (n: number) => userEvent.click(screen.getAllByRole('button', { name: '★' })[n - 1]!)
const quiet = () => vi.spyOn(console, 'error').mockImplementation(() => {})

describe('the problem', () => {
  test('1: the stars stay lit after sending', async () => {
    render(<Form1 />)
    await star(3)
    await click('Send')
    expect(screen.getByText(/Thank you/)).toBeVisible()
    expect(lit()).toBe(3)
  })
  test('2: the text and the stars disagree', async () => {
    render(<Form2 />)
    await star(3)
    await click('Send')
    expect(screen.getByText('Your score: 0')).toBeVisible()
    expect(lit()).toBe(3)
  })
  test('3: the effect repairs sending, but not a refused click', async () => {
    const { unmount } = render(<Form3 bought />)
    await star(3)
    await click('Send')
    expect(lit()).toBe(0)
    unmount()
    render(<Form3 bought={false} />)
    await star(3)
    expect(screen.getByText('Your score: 0')).toBeVisible()
    expect(lit()).toBe(3)
  })
})

describe('implementations', () => {
  test('the component decides', async () => {
    render(<Own />)
    expect(pressed(screen.getByRole('group'))).toEqual(['2'])
    await click('3')
    expect(pressed(screen.getByRole('group'))).toEqual(['3'])
  })
  test('the page decides, and sending clears the rating', async () => {
    render(<Controlled />)
    await click('3')
    expect(pressed(screen.getByRole('group'))).toEqual(['3'])
    await click('Send')
    expect(pressed(screen.getByRole('group'))).toEqual([])
  })
  test('both ways in one component', async () => {
    render(<Both />)
    const [first, second] = screen.getAllByRole('group') as [HTMLElement, HTMLElement]
    for (const rating of [first, second]) await userEvent.click(within(rating).getByRole('button', { name: '3' }))
    expect([pressed(first), pressed(second)]).toEqual([['3'], ['3']])
    await click('Clear')
    expect([pressed(first), pressed(second)]).toEqual([['3'], []])
  })
  test('without onChange, a controlled rating does not move', async () => {
    render(<Rating value={2} />)
    await click('3')
    expect(pressed(screen.getByRole('group'))).toEqual(['2'])
  })
  test('the typed rating works', async () => {
    render(simple)
    await click('1')
    expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('1')
  })
  test('filters narrow the list together, and clear together', async () => {
    render(<Products />)
    const names = () => screen.getAllByRole('listitem').map((li) => li.textContent)
    await userEvent.type(box(), 'desk')
    expect(names()).toEqual(['Desk', 'Desk mat'])
    await userEvent.selectOptions(screen.getByRole('combobox'), '2')
    expect(names()).toEqual(['Desk'])
    await click('Clear filters')
    expect(names()).toHaveLength(3)
    expect(box()).toHaveValue('')
    expect(screen.getByRole('combobox')).toHaveValue('1')
  })
  test('the form reads its field when it is sent', async () => {
    const save = vi.fn()
    render(<AddressForm save={save} />)
    await userEvent.clear(box())
    await userEvent.type(box(), 'Kandy')
    await click('Save')
    expect(save).toHaveBeenCalledWith('Kandy')
  })
  test('the challenge starts with a Clear button that does not clear', async () => {
    render(<Starter />)
    await click('M')
    expect(screen.getByText('Chosen: M')).toBeVisible()
    await click('Clear')
    expect(screen.getByText('Chosen: nothing')).toBeVisible()
    expect(screen.getByRole('button', { name: 'M' })).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('mistakes', () => {
  test('a value without onChange cannot be typed in, and React says so', async () => {
    const error = quiet()
    const { unmount } = render(<FrozenWrong />)
    await userEvent.type(box(), '!')
    expect(box()).toHaveValue('Colombo')
    expect(String(error.mock.calls[0]?.[0])).toContain('without an `onChange` handler')
    unmount()
    render(<FrozenRight />)
    await userEvent.type(box(), '!')
    expect(box()).toHaveValue('Colombo!')
  })
  test.each([['undefined does not clear the field, and React warns', SwitchWrong, 'Galle', true], ['an empty text does', SwitchRight, '', false]])('%s', async (_, City, after, warns) => {
    const error = quiet()
    render(<City />)
    await userEvent.type(box(), 'Galle')
    await click('Clear')
    expect(box()).toHaveValue(after)
    expect(error.mock.calls.some((call) => /changing an? (un)?controlled input/.test(String(call[0])))).toBe(warns)
    error.mockRestore()
  })
  test.each([['a copy stays at 5', CopyWrong, 'Volume: 5'], ['the prop follows', CopyRight, 'Volume: 0']])('%s', async (_, Player, text) => {
    render(<Player />)
    await click('Mute')
    expect(screen.getByText(text)).toBeVisible()
  })
  test.each([['defaultValue keeps the old name', DefaultWrong, 'Ada'], ['a key starts again', DefaultRight, 'Grace']])('%s', (_, EditUser, name) => {
    const { rerender } = render(<EditUser user={{ id: 1, name: 'Ada' }} />)
    rerender(<EditUser user={{ id: 2, name: 'Grace' }} />)
    expect(box()).toHaveValue(name)
  })
  test('refusing says nothing, and the better field explains', async () => {
    const { unmount } = render(<RefuseWrong />)
    await userEvent.type(box(), '07a')
    expect(box()).toHaveValue('07')
    unmount()
    render(<RefuseRight />)
    expect(box()).not.toBeInvalid()
    await userEvent.type(box(), '07a')
    expect(box()).toHaveValue('07a')
    expect(box()).toBeInvalid()
    expect(box()).toHaveAccessibleDescription('Use digits only.')
  })
  test.each([['with state', AllWrong], ['without state', AllRight]])('the form %s sends both fields', async (_, Contact) => {
    const send = vi.fn()
    render(<Contact send={send} />)
    await userEvent.type(screen.getByRole('textbox', { name: 'Name' }), 'Ada')
    await userEvent.type(screen.getByRole('textbox', { name: 'Email' }), 'ada@example.com')
    await click('Send')
    expect(send).toHaveBeenCalledWith('Ada', 'ada@example.com')
  })
})

test('the question is right: 0 is taken for no value', () => {
  render(<Volume value={0} />)
  expect(screen.getByRole('button')).toHaveTextContent('Volume: 5')
})

test('the recap works', async () => {
  render(<Recap />)
  await click('2')
  expect(screen.getByRole('button', { name: '2' })).toHaveAttribute('aria-pressed', 'true')
  await click('Clear')
  expect(screen.getByRole('button', { name: '2' })).toHaveAttribute('aria-pressed', 'false')
  expect(box()).toHaveValue('Great!')
})
