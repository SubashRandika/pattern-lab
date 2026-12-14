import { fireEvent, render, screen } from '@testing-library/react'
import { StrictMode, useReducer } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { App as Starter } from './samples/challenge/starter/app'
import { QueueEditor } from './samples/editor'
import { playerReducer as FallthroughRight } from './samples/mistake-fallthrough-right'
import { playerReducer as FallthroughWrong } from './samples/mistake-fallthrough-wrong'
import { Controls as IconsRight } from './samples/mistake-icons-right'
import { Controls as IconsWrong } from './samples/mistake-icons-wrong'
import { Player as InitRight } from './samples/mistake-init-right'
import { Player as InitWrong } from './samples/mistake-init-wrong'
import { queueReducer as randomRight } from './samples/mistake-random-right'
import { queueReducer as randomWrong } from './samples/mistake-random-wrong'
import { Player as SetterRight } from './samples/mistake-setter-right'
import { Player as SetterWrong } from './samples/mistake-setter-wrong'
import { RepeatButton as ToggleRight } from './samples/mistake-toggle-right'
import { RepeatButton as ToggleWrong } from './samples/mistake-toggle-wrong'
import { Player } from './samples/player'
import { Player as Player1 } from './samples/player-1'
import { Player as Player2 } from './samples/player-2'
import { Player as Player3 } from './samples/player-3'
import { Counter } from './samples/question-twice'
import { timerReducer } from './samples/question-impure'
import { Tally } from './samples/recap'
import { createPlayer, playerReducer } from './samples/reducer'
import { songs } from './samples/songs'
import { undoable } from './samples/undoable'
import { VolumeControl } from './samples/volume'

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const shows = (text: string) => expect(screen.getByText(text)).toBeVisible()
const end = () => fireEvent.ended(document.querySelector('audio')!)

describe('the problem', () => {
  test('1: next goes round', () => {
    render(<Player1 />)
    click('Next')
    click('Next')
    click('Next')
    shows('Paused: Rain on Glass')
  })
  test('2: the end of the last song stops, and Next starts from the top', () => {
    render(<Player2 />)
    click('Play')
    end()
    end()
    shows('Playing: Night Bus')
    end()
    shows('Paused: Night Bus')
    click('Next')
    shows('Paused: Rain on Glass')
  })
  test('3: removing the song that plays leaves nothing, and the button still says Pause', () => {
    render(<Player3 />)
    click('Play')
    click('Remove Rain on Glass')
    shows('Nothing to play')
    expect(screen.getByRole('button', { name: 'Pause' })).toBeVisible()
  })
})

describe('the reducer', () => {
  const start = createPlayer(songs)
  test('the first state', () => expect(start).toEqual({ queue: songs, currentId: 's1', playing: false }))
  test('skipping goes round, ending stops at the last song', () => {
    const last = { ...start, currentId: 's3', playing: true }
    expect(playerReducer(last, { type: 'skipped' })).toEqual({ ...last, currentId: 's1' })
    expect(playerReducer(last, { type: 'ended' })).toEqual({ ...last, playing: false })
  })
  test('removing the song that plays goes on with the next one', () => {
    const playing = { ...start, playing: true }
    expect(playerReducer(playing, { type: 'removed', id: 's1' })).toEqual({ queue: songs.slice(1), currentId: 's2', playing: true })
    const last = { ...start, currentId: 's3', playing: true }
    expect(playerReducer(last, { type: 'removed', id: 's3' })).toEqual({ queue: songs.slice(0, 2), currentId: null, playing: false })
    expect(playerReducer(playing, { type: 'removed', id: 's2' })).toEqual({ ...playing, queue: [songs[0], songs[2]] })
  })
  test('choosing the song that plays returns the same state', () => {
    const playing = { ...start, playing: true }
    expect(playerReducer(playing, { type: 'chosen', id: 's1' })).toBe(playing)
    expect(playerReducer(start, { type: 'chosen', id: 's1' })).toEqual(playing)
  })
  test('it never changes what it gets', () => {
    const frozen = { ...start, queue: [...songs] }
    Object.freeze(frozen.queue)
    Object.freeze(frozen)
    for (const action of [{ type: 'toggled' }, { type: 'skipped' }, { type: 'ended' }, { type: 'chosen', id: 's2' }, { type: 'removed', id: 's1' }] as const) {
      expect(() => playerReducer(frozen, action)).not.toThrow()
    }
  })
})

describe('implementations', () => {
  test('the volume unmutes when it gets louder, and stays between 0 and 10', () => {
    render(<VolumeControl />)
    click('Mute')
    shows('Volume: muted')
    click('Louder')
    shows('Volume: 6')
    for (let i = 0; i < 9; i++) click('Quieter')
    shows('Volume: 0')
  })
  test('the player and its queue work together', () => {
    render(<Player />)
    click('Play')
    click('Remove Rain on Glass')
    shows('Playing: Slow Rivers')
    end()
    shows('Playing: Night Bus')
    expect(screen.getByRole('button', { name: 'Night Bus' })).toHaveAttribute('aria-current', 'true')
  })
  test('dispatch is the same function in every render', () => {
    const seen = new Set<unknown>()
    function Probe() {
      const [state, dispatch] = useReducer(playerReducer, songs, createPlayer)
      seen.add(dispatch)
      return <button onClick={() => dispatch({ type: 'toggled' })}>{String(state.playing)}</button>
    }
    render(<Probe />)
    click('false')
    click('true')
    expect(seen.size).toBe(1)
  })
  test('undo and redo work around any reducer', () => {
    render(<QueueEditor />)
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled()
    click('Remove Slow Rivers')
    click('Remove Night Bus')
    shows('1 songs')
    click('Undo')
    shows('2 songs')
    click('Undo')
    shows('3 songs')
    click('Redo')
    shows('2 songs')
    click('Remove Rain on Glass')
    expect(screen.getByRole('button', { name: 'Redo' })).toBeDisabled()
  })
  test('nothing changed, nothing is remembered', () => {
    const history = { past: [], present: { ...createPlayer(songs), playing: true }, future: [] }
    expect(undoable(playerReducer)(history, { type: 'chosen', id: 's1' })).toBe(history)
    expect(undoable(playerReducer)(history, { type: 'undone' })).toBe(history)
  })
  test('the recap adds and clears', () => {
    render(<Tally />)
    click('Add one: 0')
    click('Add one: 1')
    click('Clear')
    expect(screen.getByRole('button', { name: 'Add one: 0' })).toBeVisible()
  })
  test('the challenge starts without a reducer, and the page still works', () => {
    render(<Starter />)
    fireEvent.click(screen.getByRole('radio', { name: 'Jupiter' }))
    click('Next')
    shows('Question 2 of 3')
  })
})

describe('mistakes', () => {
  test('a case without its own return falls into the next one', () => {
    const paused = { playing: false, song: 1 }
    expect(FallthroughWrong(paused, { type: 'paused' })).toEqual({ playing: false, song: 2 })
    expect(FallthroughRight(paused, { type: 'paused' })).toBe(paused)
  })
  test.each([['a setter forgets the song that plays', SetterWrong, 'Nothing to play'], ['the reducer goes on', SetterRight, 'Playing: Slow Rivers']])('%s', (_, Component, text) => {
    render(<Component />)
    click('Play')
    click('Remove Rain on Glass')
    shows(text)
  })
  test('a random reducer gives two answers for one question', () => {
    const random = vi.spyOn(Math, 'random')
    random.mockReturnValueOnce(0.9).mockReturnValueOnce(0.9).mockReturnValueOnce(0.1).mockReturnValueOnce(0.1)
    expect(randomWrong(songs, { type: 'shuffled' })).not.toEqual(randomWrong(songs, { type: 'shuffled' }))
    const order = [...songs].reverse()
    expect(randomRight(songs, { type: 'shuffled', order })).toBe(randomRight(songs, { type: 'shuffled', order }))
  })
  test('in Strict Mode, React calls a reducer twice for one action', () => {
    const counted = vi.fn(playerReducer)
    function Probe() {
      const [state, dispatch] = useReducer(counted, songs, createPlayer)
      return <button onClick={() => dispatch({ type: 'toggled' })}>{String(state.playing)}</button>
    }
    render(<StrictMode><Probe /></StrictMode>)
    click('false')
    expect(counted).toHaveBeenCalledTimes(2)
  })
  test('a reducer and a state toggle the same way', () => {
    render(<><ToggleWrong /><ToggleRight /></>)
    for (const button of screen.getAllByRole('button', { name: 'Repeat' })) fireEvent.click(button)
    expect(screen.getAllByRole('button', { name: 'Repeat' }).map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'true'])
  })
  test('only the better controls have names', () => {
    const { unmount } = render(<IconsWrong />)
    expect(screen.queryByRole('button', { name: 'Play' })).toBeNull()
    unmount()
    render(<IconsRight />)
    click('Play')
    expect(screen.getByRole('button', { name: 'Pause' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Next song' })).toBeVisible()
  })
  test.each([['without an initializer, the first state is made at every render', InitWrong, 3], ['with one, once', InitRight, 1]])('%s', (_, Component, times) => {
    const create = vi.fn(createPlayer)
    render(<Component songs={songs} create={create} />)
    click('Play')
    click('Volume: 5')
    expect(create).toHaveBeenCalledTimes(times)
  })
})

describe('the questions are right', () => {
  test('two dispatches add two', () => {
    render(<Counter />)
    click('Count: 0')
    expect(screen.getByRole('button')).toHaveTextContent('Count: 2')
  })
  test('the timer reducer gives another answer each time', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValueOnce(1).mockReturnValueOnce(2)
    const stopped = { running: false, startedAt: null }
    expect(timerReducer(stopped, { type: 'started' })).not.toEqual(timerReducer(stopped, { type: 'started' }))
    expect(now).toHaveBeenCalledTimes(2)
  })
})
