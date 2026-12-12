import { expect, test } from 'vitest'
import { maxText, readMessage } from './protocol'

const error = { file: 'app.tsx', line: 3, column: null, message: 'Oh no' }

test.each([
  { type: 'ready' }, { type: 'alive' }, { type: 'rendered', runId: 1 },
  { type: 'console', runId: 1, level: 'warn', text: 'Hi' },
  { type: 'error', runId: 1, error },
  { type: 'checked', runId: 1, results: [{ name: 'A', passed: true }, { name: 'B', passed: false, message: 'No', thrown: true }] },
])('accepts $type', (message) => expect(readMessage(message)).toEqual(message))

test.each([
  ['nothing', null], ['text', 'ready'], ['an unknown type', { type: 'won' }], ['no run', { type: 'rendered' }],
  ['an object as console text', { type: 'console', runId: 1, level: 'log', text: { not: 'text' } }],
  ['an unknown console level', { type: 'console', runId: 1, level: 'shout', text: 'Hi' }],
  ['an error with no details', { type: 'error', runId: 1, error: null }],
  ['an error on a line that is not a number', { type: 'error', runId: 1, error: { ...error, line: '3' } }],
  ['an error whose message is an object', { type: 'error', runId: 1, error: { ...error, message: {} } }],
  ['results that are not a list', { type: 'checked', runId: 1, results: 'all passed' }],
  ['no results at all', { type: 'checked', runId: 1, results: [] }],
  ['a result with no name', { type: 'checked', runId: 1, results: [{ passed: true }] }],
  ['a result that failed without a reason', { type: 'checked', runId: 1, results: [{ name: 'A', passed: false }] }],
])('refuses %s', (_, message) => expect(readMessage(message)).toBeNull())

test('cuts very long text', () => {
  const long = 'x'.repeat(maxText + 5)
  expect(readMessage({ type: 'console', runId: 1, level: 'log', text: long })).toMatchObject({ text: `${'x'.repeat(maxText)}… (5 more characters)` })
  expect(readMessage({ type: 'error', runId: 1, error: { ...error, message: long } })).toMatchObject({ error: { message: expect.stringContaining('5 more characters') } })
})
