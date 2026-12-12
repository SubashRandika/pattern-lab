import { describe, expect, test } from 'vitest'
import { addDays, daysBetween, describeDay, isDay, toLocalDay } from './day'

const today = new Date(2026, 2, 1, 0, 30)
test.each([['2026-03-01', 'Today'], ['2026-02-28', 'Yesterday'], ['2026-03-02', 'Tomorrow'], ['2026-02-20', '20 Feb 2026'], ['2026-03-20', '20 Mar 2026']])('%s is "%s"', (day, words) => expect(describeDay(day, today)).toBe(words))

// 29 March and 25 October 2026 have 23 and 25 hours in much of Europe.
test.each([['2026-02-28', 1, '2026-03-01'], ['2028-02-28', 1, '2028-02-29'], ['2026-12-31', 1, '2027-01-01'], ['2026-03-28', 2, '2026-03-30'], ['2026-10-24', 2, '2026-10-26'], ['2026-03-01', -1, '2026-02-28']])('%s and %s days is %s', (from, days, to) => {
  expect(addDays(from, days)).toBe(to)
  expect(daysBetween(from, to)).toBe(days)
})
test.each([['2026-02-28', true], ['2026-02-30', false], ['2026-13-01', false], ['28/02/2026', false], ['', false]])('"%s" is a real day: %s', (day, real) => expect(isDay(day)).toBe(real))

describe('toLocalDay', () => {
  test('uses the local calendar, even late at night', () => expect(toLocalDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05'))
  test('uses the local calendar just after midnight', () => expect(toLocalDay(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05'))
})
