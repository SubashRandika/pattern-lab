import { composeStories } from '@storybook/react'
import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { FinePage } from './samples/offices/parking/mistake-silent-right'
import { FinePage as SilentPage } from './samples/offices/parking/mistake-silent-wrong'
import { PermitPage } from './samples/offices/parking/permit-page-1'
import { PassportPage } from './samples/offices/passports/passport-page'
import { PickUpDate } from './samples/offices/passports/pick-up-date'
import { WeddingPage } from './samples/offices/weddings/question-rules'
import { WeddingDay } from './samples/recap'
import * as system from './samples/system'
import { catalogue, unfinished } from './samples/system/catalogue'
import * as dateField from './samples/system/date-field.stories'
import { components as byHand } from './samples/system/list-by-hand'
import { DateField as Everything } from './samples/system/mistake-everything-wrong'
import * as nextVersion from './samples/system/mistake-removed-wrong'
import * as notice from './samples/system/notice.stories'
import * as oldDateField from './samples/system/old-date-field.stories'
import { FeeLine } from './samples/system/question-spot'

const files = [dateField, notice, oldDateField]

test('the field of the parking office has no name, and takes 3 April for 4 March', () => {
  render(<PermitPage />)
  expect(screen.getByRole('textbox').closest('label')).toBeNull()
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '03/04/2027' } })
  expect(screen.getByText('Valid until 4 March 2027')).toBeInTheDocument()
})

test('DateField has a name and a hint, and gives the day in one way', () => {
  const onValueChange = vi.fn()
  render(<system.DateField label="Day" hint="Closed on Sunday." value="" onValueChange={onValueChange} />)
  const field = screen.getByLabelText('Day')
  expect(field).toHaveAccessibleDescription('Closed on Sunday.')
  fireEvent.change(field, { target: { value: '2027-04-03' } })
  expect(onValueChange.mock.calls).toEqual([['2027-04-03']])
})

test('the passport office uses it, and adds what only passports need', () => {
  render(<PassportPage />)
  fireEvent.change(screen.getByLabelText('Date of birth'), { target: { value: '1990-05-01' } })
  expect(screen.getByRole('status')).toHaveTextContent('We have your date of birth.')
  render(<PickUpDate ready="2027-04-12" value="" onValueChange={() => {}} />)
  expect(screen.getByLabelText('Pick up on')).toHaveAttribute('min', '2027-04-12')
  expect(screen.getByLabelText('Pick up on')).toHaveAccessibleDescription('Your passport is ready on 2027-04-12.')
})

test('the other samples show what they say', () => {
  render(<><WeddingDay day="" setDay={() => {}} /><FinePage day="" setDay={() => {}} /></>)
  expect(screen.getByLabelText('Your day')).toHaveAccessibleDescription(/Fridays/)
  expect(screen.getByLabelText('Day of the fine')).toHaveAttribute('type', 'date')
  render(<><SilentPage kind="date" day="" setDay={() => {}} /><FeeLine name="Passport" /></>)
  expect(screen.getByText('Passport: €70.00')).toBeInTheDocument()
  render(<WeddingPage save={() => {}} />)
  expect(screen.getByLabelText('Second choice')).toBeInTheDocument()
})

test('a field for every office asks a page without an office for its zone', () => {
  render(<Everything value="" onValueChange={() => {}} />)
  expect(screen.getByLabelText('Valid from, zone undefined')).toBeInTheDocument()
})

test('the stories work, and the catalogue is made from them', () => {
  const { Chosen } = composeStories(dateField)
  render(<Chosen />)
  expect(screen.getByLabelText('Day')).toHaveValue('2027-04-03')
  expect(catalogue(files)).toEqual([
    { name: 'DateField', status: 'stable', states: ['Empty', 'Chosen', 'WithHint'] },
    { name: 'Notice', status: 'trial', states: ['Short'] },
    { name: 'OldDateField', status: 'leaving', states: ['Empty'] },
  ])
})

test('Vite can collect the files of stories, as the lesson says', () => {
  const found = (import.meta as unknown as { glob: (path: string, options: object) => Record<string, typeof dateField> }).glob('./samples/system/*.stories.tsx', { eager: true })
  expect(catalogue(Object.values(found))).toEqual(catalogue(files))
})

test('a component without stories, or without a status, is unfinished', () => {
  expect(unfinished(system, files)).toEqual([])
  expect(unfinished(system, [dateField, oldDateField])).toEqual(['Notice'])
  expect(unfinished(system, [dateField, oldDateField, { ...notice, default: { title: 'Notice' } }])).toEqual(['Notice'])
})

test('the list by hand: each entry is wrong, and one is missing', () => {
  const real = new Map(catalogue(files).map((entry) => [entry.name, entry]))
  expect(byHand.filter((entry) => !real.has(entry.name)).map((entry) => entry.name)).toEqual(['TimeField'])
  expect(byHand.filter((entry) => real.has(entry.name) && real.get(entry.name)!.status !== entry.status).map((entry) => entry.name)).toEqual(['DateField', 'OldDateField'])
  expect(byHand[0]!.states).not.toEqual(real.get('DateField')!.states)
  expect([...real.keys()].filter((name) => !byHand.some((entry) => entry.name === name))).toEqual(['Notice'])
})

test('the old field already is the new one, and in the next version it is gone', () => {
  const setDate = vi.fn()
  render(<system.OldDateField text="Day" date="" setDate={setDate} />)
  fireEvent.change(screen.getByLabelText('Day'), { target: { value: '2027-04-03' } })
  expect(setDate).toHaveBeenCalledWith('2027-04-03')
  expect(Object.keys(nextVersion)).not.toContain('OldDateField')
})
