import { expect, test } from 'vitest'
import { describeDay } from './day'

const today = new Date(2026, 2, 1, 0, 30)
test.each([['2026-03-01', 'Today'], ['2026-02-28', 'Yesterday'], ['2026-02-20', '20 Feb 2026']])('%s is "%s"', (day, words) => expect(describeDay(day, today)).toBe(words))
