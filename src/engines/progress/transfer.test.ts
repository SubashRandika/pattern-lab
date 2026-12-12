import { expect, test } from 'vitest'
import { scored, opened } from '@/test/evidence'
import { readProgressFile, writeProgressFile } from './transfer'

const evidence = [opened(), scored(50, '2026-01-02', ['q1'])]
const file = (change: object) => JSON.stringify({ app: 'patternlab', format: 1, evidence, ...change })

test('what is exported can be read back unchanged', () => {
  expect(readProgressFile(writeProgressFile(evidence, new Date()))).toEqual({ ok: true, evidence, rejected: 0 })
})
test('says when it was exported', () => {
  expect(JSON.parse(writeProgressFile([], new Date('2026-01-02T03:04:05.000Z')))).toMatchObject({ app: 'patternlab', format: 1, exportedAt: '2026-01-02T03:04:05.000Z' })
})
test.each([
  ['not JSON', 'hello'], ['empty', ''], ['JSON that is not an object', '[]'], ['null', 'null'],
  ["another app's file", JSON.stringify({ app: 'other', format: 1, evidence })],
  ['no evidence', file({ evidence: undefined })], ['evidence that is not a list', file({ evidence: {} })], ['no format', file({ format: undefined })],
])('refuses a file that is %s', (_, text) => expect(readProgressFile(text)).toEqual({ ok: false, because: 'not-ours' }))
test('refuses a file from a newer version', () => expect(readProgressFile(file({ format: 2 }))).toEqual({ ok: false, because: 'newer' }))
test('leaves out damaged records and counts them', () => {
  expect(readProgressFile(file({ evidence: [evidence[0], null, { ...evidence[1], score: 900 }, evidence[1]] }))).toEqual({ ok: true, evidence, rejected: 2 })
})
test('accepts a file saved with a byte order mark', () => expect(readProgressFile('﻿' + file({})).ok).toBe(true))
