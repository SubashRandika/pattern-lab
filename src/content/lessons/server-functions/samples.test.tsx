import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { prerender } from 'react-dom/static.edge'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import { CancelButton } from './samples/cancel-button'
import { cancelShift } from './samples/cancel-shift'
import { db } from './samples/food-bank'
import * as messageRight from './samples/mistake-message-right'
import * as messageWrong from './samples/mistake-message-wrong'
import * as pageRight from './samples/mistake-page-right'
import * as pageWrong from './samples/mistake-page-wrong'
import * as raceRight from './samples/mistake-race-right'
import * as raceWrong from './samples/mistake-race-wrong'
import * as whoRight from './samples/mistake-who-right'
import * as whoWrong from './samples/mistake-who-wrong'
import { orderShirt } from './samples/question-price'
import { takePlace } from './samples/question-refresh'
import * as recap from './samples/recap'
import { POST } from './samples/route-2'
import { ShiftList } from './samples/shift-list'
import { TakeButton } from './samples/take-button-1'
import { TakeForm } from './samples/take-form'
import { takeShift } from './samples/take-shift'

// Requests made by hand, forms without JavaScript, the new list and production errors were checked in real builds: see D-104.
// Here Next.js only lends its names.
const visitor = vi.hoisted(() => ({ id: 'cem' as string | undefined }))
// The visitor of the moment in which the request arrives, so that two people can call at once.
vi.mock('next/headers', () => ({ cookies: async (value = visitor.id) => ({ get: () => value && { value } }) }))
const refresh = vi.hoisted(() => vi.fn())
vi.mock('next/cache', () => ({ refresh }))
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }))

beforeEach(async () => {
  visitor.id = 'cem'
  refresh.mockClear()
  for (const id of ['s1', 's2']) for (const name of ['cem', 'dora']) await db.cancel(id, name)
})
const free = async (id: string) => (await db.shifts()).find((shift) => shift.id === id)?.free
const form = (fields: Record<string, string>) => {
  const data = new FormData()
  for (const [name, value] of Object.entries(fields)) data.set(name, value)
  return data
}
const yours = 'It is yours. See you there!'
const gone = 'This shift is not free any more.'

describe('the problem', () => {
  test('the button and the address disagree, and nothing says so', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => POST(new Request(`https://food.example${String(url)}`, init)))
    render(<TakeButton id="s1" title="Monday" />)
    await userEvent.click(screen.getByRole('button', { name: 'Take Monday' }))
    expect(await screen.findByText(gone)).toBeInTheDocument()
    expect(await free('s1')).toBe(2)
  })
  test('with the name that the address reads, the place is taken', async () => {
    const answer = await POST(new Request('https://food.example/api/take-shift', { method: 'POST', body: JSON.stringify({ shiftId: 's1' }) }))
    expect(await answer.json()).toEqual({ text: yours })
    expect(await free('s1')).toBe(1)
  })
})

describe('implementations', () => {
  test('the form takes a place, says so, and asks for the list again', async () => {
    const { errors, page } = await renderServer(<ShiftList />, { TakeForm })
    expect(errors).toEqual([])
    render(<>{await page()}</>)
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Monday, 9:00. Free places: 2')
    await userEvent.click(screen.getByRole('button', { name: 'Take Monday, 9:00' }))
    expect(screen.getByText('Saving…')).toBeInTheDocument()
    expect(await screen.findByText(yours)).toBeInTheDocument()
    expect(await free('s1')).toBe(1)
    expect(refresh).toHaveBeenCalledTimes(1)
  })
  test('the function says no to strangers, full shifts and unknown ids', async () => {
    expect(await takeShift('', form({ shift: 'nope' }))).toBe(gone)
    expect(await takeShift('', form({}))).toBe(gone)
    await db.take('s2', 'dora')
    expect(await takeShift('', form({ shift: 's2' }))).toBe(gone)
    visitor.id = undefined
    expect(await takeShift('', form({ shift: 's1' }))).toBe('Please sign in first.')
    expect(await free('s1')).toBe(2)
  })
  test('cancelling: only text, only when signed in, only your own shift', async () => {
    const cancel = vi.spyOn(db, 'cancel')
    await cancelShift({ any: 1 } as never)
    visitor.id = undefined
    await cancelShift('s1')
    expect(cancel).not.toHaveBeenCalled()
    visitor.id = 'cem'
    await cancelShift('s1')
    expect(cancel).toHaveBeenCalledExactlyOnceWith('s1', 'cem')
    expect(refresh).toHaveBeenCalledTimes(1)
  })
  test('the button cancels once, and says what it is doing', async () => {
    await db.take('s1', 'cem')
    const cancel = vi.spyOn(db, 'cancel')
    render(<CancelButton id="s1" title="Monday" />)
    await userEvent.dblClick(screen.getByRole('button', { name: 'Cancel Monday' }))
    expect(screen.getByRole('button', { name: 'Cancelling…' })).toHaveFocus()
    expect(await screen.findByRole('button', { name: 'Cancel Monday' })).toBeInTheDocument()
    expect(cancel).toHaveBeenCalledTimes(1)
    expect(await free('s1')).toBe(2)
  })
  test('recap: the browser gets a reference, and the form runs the function', async () => {
    const { payload, errors, page } = await renderServer(<recap.TakeForm id="s1" />, {}, { takeShift: recap.takeShift })
    expect(errors).toEqual([])
    expect(payload).toContain('"id":"takeShift"')
    expect(payload).not.toContain('volunteer')
    render(<>{await page()}</>)
    await userEvent.click(screen.getByRole('button', { name: 'Take this shift' }))
    await vi.waitFor(() => expect(refresh).toHaveBeenCalledTimes(1))
    expect(await free('s1')).toBe(1)
  })
})

describe('mistakes', () => {
  test('page: without a check in the function, any caller closes the shift', async () => {
    const close = vi.spyOn(db, 'close').mockResolvedValue()
    await pageRight.closeShift('s1')
    expect(close).not.toHaveBeenCalled()
    await pageWrong.closeShift('s1')
    expect(close).toHaveBeenCalledTimes(1)
    visitor.id = 'ada'
    await pageRight.closeShift('s1')
    expect(close).toHaveBeenCalledTimes(2)
  })
  test('who: a bound name is in the HTML, where it can be changed', async () => {
    const html = async (page: Awaited<ReturnType<typeof renderServer>>) => {
      expect(page.errors).toEqual([])
      const box = document.createElement('div')
      box.innerHTML = await new Response((await prerender(<>{await page.page()}</>)).prelude).text()
      return [...box.querySelectorAll<HTMLInputElement>('input[type=hidden]')].map((field) => field.value)
    }
    expect(await html(await renderServer(<whoWrong.MyShifts volunteer="ben" />, {}, { cancelFor: whoWrong.cancelFor }))).toContain('["ben","s2"]')
    expect(await html(await renderServer(<whoRight.MyShifts volunteer="ben" />, {}, { cancelShift }))).toContain('["s2"]')

    const cancel = vi.spyOn(db, 'cancel').mockResolvedValue()
    visitor.id = 'ben'
    await whoWrong.cancelFor('ada', 's1')
    expect(cancel).toHaveBeenLastCalledWith('s1', 'ada')
    await cancelShift('s1')
    expect(cancel).toHaveBeenLastCalledWith('s1', 'ben')
  })
  test('message: one throws what the other returns', async () => {
    const long = 'a'.repeat(201)
    await expect(messageWrong.saveNote(long)).rejects.toThrow('Use at most 200 letters.')
    expect(await messageRight.saveNote(long)).toBe('Use at most 200 letters.')
    expect(await db.note('cem')).toBeUndefined()
    expect(await messageRight.saveNote('I bring a van.')).toBe('Saved.')
    expect(await db.note('cem')).toBe('I bring a van.')
  })
  test('race: two people get the last place, or only one', async () => {
    const both = (take: (id: string) => Promise<string>) => Promise.all(['cem', 'dora'].map((name) => {
      visitor.id = name
      return take('s2')
    }))
    expect(await both(raceRight.takeShift)).toEqual([yours, gone])
    expect(await free('s2')).toBe(0)
    await db.cancel('s2', 'cem')
    expect(await both(raceWrong.takeShift)).toEqual([yours, yours])
    expect(await free('s2')).toBe(-1)
  })
})

describe('questions', () => {
  test('refresh: the place is taken, and nobody asks for the list', async () => {
    await takePlace(form({ shift: 's1' }))
    expect(await free('s1')).toBe(1)
    expect(refresh).not.toHaveBeenCalled()
  })
  test('price: the shirt costs what the form says', async () => {
    await orderShirt(form({ size: 'M', price: '0' }))
    expect(await db.orders()).toEqual([{ volunteer: 'cem', size: 'M', price: 0 }])
  })
})
