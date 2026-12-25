import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import type { DayProps, Part } from './samples/contract'
import { mount as mountExcursions } from './samples/excursions/part'
import { showParts as showPartsRight } from './samples/mistake-all-right'
import { showParts as showPartsWrong } from './samples/mistake-all-wrong'
import { Day } from './samples/mistake-team-right'
import { VoyagePage } from './samples/page-1'
import { Page } from './samples/question-context'
import { mount as mountRecap } from './samples/recap'
import { mount as mountRestaurant } from './samples/restaurant/part'

// What two separate builds do is in e2e/micro-frontends.spec.ts. Here is what one build can show.

let box: HTMLElement
const place = () => document.body.appendChild(box = document.createElement('div'))
afterEach(() => box?.remove())
const day = (): DayProps => ({ guest: 'Ida', onBooked: vi.fn() })

test('in one app, all parts are on the page', async () => {
  const props = day()
  render(<VoyagePage {...props} />)
  expect(screen.getByText('Cabin of Ida: 7012, towards the bow')).toBeVisible()
  await userEvent.click(screen.getByRole('button', { name: 'Harbour tour for Ida' }))
  expect(props.onBooked).toHaveBeenCalledWith('Harbour tour at 10:00')
})

test.each([['the part', mountRestaurant], ['the recap', mountRecap]])('%s with React keeps its state when it gets new props, and leaves nothing behind', async (_, mount) => {
  const props = day(), next = day()
  const part = await act(async () => mount(place(), props, vi.fn()))
  await userEvent.click(screen.getByRole('button', { name: 'One more person' }))
  await act(async () => part.update({ ...next, guest: 'Bo' }))
  expect(screen.getByText('A table for Bo and 2 more')).toBeVisible()
  await userEvent.click(screen.getByRole('button', { name: 'Book a table' }))
  expect(next.onBooked).toHaveBeenCalledWith('Dinner for 3 at 19:30')
  expect(props.onBooked).not.toHaveBeenCalled()
  await act(async () => part.unmount())
  expect(box).toBeEmptyDOMElement()
})

test('a part without React keeps the same contract', async () => {
  const props = day(), next = day()
  const part = mountExcursions(place(), props, vi.fn())
  part.update({ ...next, guest: 'Bo' })
  await userEvent.click(screen.getByRole('button', { name: 'Harbour tour for Bo' }))
  expect(next.onBooked).toHaveBeenCalledWith('Harbour tour at 10:00')
  part.unmount()
  expect(box).toBeEmptyDOMElement()
})

test('waiting for all parts shows none when one is missing. Alone, the others stay', async () => {
  const down = async (): Promise<Part<DayProps>> => { throw new Error('down') }
  const up = async (): Promise<Part<DayProps>> => ({ mount: mountExcursions })
  await expect(showPartsWrong(place(), [up, down], day())).rejects.toThrow('down')
  expect(box).toBeEmptyDOMElement()
  await showPartsRight(box, [down, up], day())
  expect(box).toHaveTextContent('Not available at the moment')
  expect(screen.getByRole('button', { name: 'Harbour tour for Ida' })).toBeVisible()
})

test('one app loads a large part later, without a second release', async () => {
  await act(async () => { render(<Day day={day()} />) })
  expect(await screen.findByText('A table for Ida and 1 more')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Harbour tour for Ida' })).toBeVisible()
})

test('question: the context of the page does not reach another root', async () => {
  const { unmount } = render(<Page />)
  await waitFor(() => expect(screen.getByText('Menu in English')).toBeVisible())
  unmount()
})
