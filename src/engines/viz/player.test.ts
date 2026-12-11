import { describe, expect, test } from 'vitest'
import { reduce, startPlayer, stepTime, type PlayerAction } from './player'

const after = (...actions: PlayerAction[]) => actions.reduce(reduce, startPlayer(3))

describe('moving between steps', () => {
  test('starts paused on the first step', () => expect(after()).toMatchObject({ step: 0, playing: false, speed: 1 }))
  test('next and previous move one step', () => {
    expect(after({ type: 'next' }, { type: 'next' }).step).toBe(2)
    expect(after({ type: 'next' }, { type: 'previous' }).step).toBe(0)
  })
  test('cannot move past either end', () => {
    expect(after({ type: 'previous' }).step).toBe(0)
    expect(after({ type: 'next' }, { type: 'next' }, { type: 'next' }).step).toBe(2)
  })
  test('can jump, but only to a step that exists', () => {
    expect(after({ type: 'go', step: 2 }).step).toBe(2)
    expect(after({ type: 'go', step: 9 }).step).toBe(2)
  })
  test.each<PlayerAction>([{ type: 'next' }, { type: 'previous' }, { type: 'go', step: 2 }])('moving by hand pauses: $type', (action) =>
    expect(after({ type: 'play' }, action).playing).toBe(false))
})

describe('playing', () => {
  test('play and pause', () => {
    expect(after({ type: 'play' }).playing).toBe(true)
    expect(after({ type: 'play' }, { type: 'pause' })).toMatchObject({ playing: false, step: 0 })
  })
  test('advances until the last step, then stops after showing it', () => {
    expect(after({ type: 'play' }, { type: 'tick' }, { type: 'tick' })).toMatchObject({ step: 2, playing: false })
  })
  test('a late tick after pausing does nothing', () => expect(after({ type: 'play' }, { type: 'pause' }, { type: 'tick' }).step).toBe(0))
  test('play at the end starts over', () => expect(after({ type: 'go', step: 2 }, { type: 'play' })).toMatchObject({ step: 0, playing: true }))
  test('replay starts over and plays', () => expect(after({ type: 'next' }, { type: 'replay' })).toMatchObject({ step: 0, playing: true }))
  test('replay from the first step restarts its animation', () => expect(after({ type: 'replay' }).run).not.toBe(after().run))
  test('reset goes back and stops', () => expect(after({ type: 'play' }, { type: 'tick' }, { type: 'reset' })).toMatchObject({ step: 0, playing: false }))
  test('reset keeps the chosen speed', () => expect(after({ type: 'speed', speed: 2 }, { type: 'reset' }).speed).toBe(2))
})

describe('finishing', () => {
  test('is finished once every step has been seen', () => expect(after({ type: 'next' }, { type: 'next' }).finished).toBe(true))
  test('jumping straight to the end is not finishing', () => expect(after({ type: 'go', step: 2 }).finished).toBe(false))
  test('the steps can be seen in any order', () => expect(after({ type: 'go', step: 2 }, { type: 'previous' }).finished).toBe(true))
  test('stays finished after a reset', () => expect(after({ type: 'next' }, { type: 'next' }, { type: 'reset' }).finished).toBe(true))
})

describe('time on a step', () => {
  test('allows time to read a long caption', () => expect(stepTime('word '.repeat(40), 1)).toBeGreaterThan(stepTime('word '.repeat(20), 1)))
  test('is never too quick', () => expect(stepTime('Hi', 1)).toBeGreaterThanOrEqual(3000))
  test('follows the speed', () => expect(stepTime('Hi', 2)).toBe(stepTime('Hi', 1) / 2))
})
