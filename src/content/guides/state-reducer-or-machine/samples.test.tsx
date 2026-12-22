import { act, renderHook } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { extraTime as bothExtra, useExam as useBoth } from './samples/both'
import { exam, start, type Exam, type ExamEvent } from './samples/start'
import { extraTime } from './samples/with-reducer'
import { machine } from './samples/with-machine'

const run = (reducer: (state: Exam, event: ExamEvent) => Exam, ...events: ExamEvent[]) => events.reduce(reducer, start)
const begin: ExamEvent = { type: 'begin', minutes: 60 }

describe('the shared hook', () => {
  test('handing in at the second the time runs out marks the exam as not handed in', () => {
    expect(run(exam, begin, { type: 'handIn' }, { type: 'timeUp' }).status).toBe('time up')
  })
  test('a second click hands the exam in twice', () => {
    expect(run(exam, begin, { type: 'handIn' }, { type: 'handIn' }).handIns).toBe(2)
  })
})

describe('a state reducer', () => {
  test('one school gives extra time once, without changing the hook', () => {
    const rule = extraTime(15)
    const extended = run(rule, begin, { type: 'timeUp' })
    expect(extended).toMatchObject({ status: 'writing', left: 15, extended: true })
    expect(run(rule, begin, { type: 'timeUp' }, { type: 'timeUp' }).status).toBe('time up')
  })
  test('it does not stop an event at the wrong moment', () => {
    expect(run(extraTime(15), begin, { type: 'handIn' }, { type: 'timeUp' }).status).toBe('time up')
  })
})

describe('a state machine', () => {
  test('time up after handing in is refused, and so is a second hand-in', () => {
    const handedIn = run(machine, begin, { type: 'handIn' })
    expect(machine(handedIn, { type: 'timeUp' })).toBe(handedIn)
    expect(machine(handedIn, { type: 'handIn' })).toBe(handedIn)
    expect(handedIn.handIns).toBe(1)
  })
  test('it has no place for one school’s rule', () => {
    expect(run(machine, begin, { type: 'timeUp' }).status).toBe('time up')
  })
})

describe('both', () => {
  test('the machine refuses what comes too late, and the school’s rule changes what it accepts', () => {
    const rule = bothExtra(15)
    expect(run((s, e) => rule(s, e, machine(s, e)), begin, { type: 'timeUp' })).toMatchObject({ status: 'writing', left: 15 })
    expect(run((s, e) => rule(s, e, machine(s, e)), begin, { type: 'handIn' }, { type: 'timeUp' }).status).toBe('handed in')
  })
  test('the shared hook, with and without the rule', () => {
    const plain = renderHook(() => useBoth())
    act(() => plain.result.current[1](begin))
    act(() => plain.result.current[1]({ type: 'timeUp' }))
    expect(plain.result.current[0].status).toBe('time up')
    const school = renderHook(() => useBoth(bothExtra(15)))
    act(() => school.result.current[1](begin))
    act(() => school.result.current[1]({ type: 'timeUp' }))
    expect(school.result.current[0]).toMatchObject({ status: 'writing', left: 15 })
    act(() => school.result.current[1]({ type: 'handIn' }))
    act(() => school.result.current[1]({ type: 'timeUp' }))
    expect(school.result.current[0].status).toBe('handed in')
  })
})
