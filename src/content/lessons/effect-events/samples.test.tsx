import { act, fireEvent, render, screen } from '@testing-library/react'
import { ESLint } from 'eslint'
import { readFileSync } from 'node:fs'
import { StrictMode, useEffect, useEffectEvent, useInsertionEffect, useLayoutEffect, type ComponentType } from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { Metronome } from './samples/metronome'
import { Metronome as Listed } from './samples/metronome-1'
import { Metronome as LeftOut } from './samples/metronome-2'
import { Metronome as ChildRight } from './samples/mistake-child-right'
import { Metronome as ChildWrong } from './samples/mistake-child-wrong'
import { Rehearsal as GoodbyeRight } from './samples/mistake-goodbye-right'
import { Rehearsal as GoodbyeWrong } from './samples/mistake-goodbye-wrong'
import { Metronome as HiddenRight } from './samples/mistake-hidden-right'
import { Metronome as HiddenWrong } from './samples/mistake-hidden-wrong'
import { BeatCounter as NeedlessRight } from './samples/mistake-needless-right'
import { BeatCounter as NeedlessWrong } from './samples/mistake-needless-wrong'
import { PracticeLog } from './samples/practice-log'
import { PracticeRoom } from './samples/practice-room'
import { SongPage } from './samples/question-later'
import { Rehearsal as RoomQuestion } from './samples/question-room'
import { Metronome as WithRef } from './samples/with-ref'

let logged: string[]
beforeEach(() => {
  vi.useFakeTimers()
  logged = []
  vi.spyOn(console, 'log').mockImplementation((...args) => void logged.push(args.join(' ')))
})
afterEach(() => { vi.useRealTimers() })

const pass = (ms: number) => act(() => vi.advanceTimersByTime(ms))
type Beat = ComponentType<{ bpm: number; volume: number }>

/** Moves the volume by one every 0.1 s for two seconds. At 120 beats a minute, four beats are due. */
function dragVolume(Metronome: Beat) {
  const { rerender } = render(<Metronome bpm={120} volume={0} />)
  for (let volume = 1; volume <= 20; volume++) { pass(100); rerender(<Metronome bpm={120} volume={volume} />) }
  return logged
}

describe('the volume moves while the metronome runs', () => {
  test('listed: no beat at all, until the slider rests', () => {
    expect(dragVolume(Listed)).toEqual([])
    pass(500)
    expect(logged).toEqual(['Click at volume 20'])
  })
  test('left out: a steady beat, with the first volume', () => {
    expect(dragVolume(LeftOut)).toEqual(Array(4).fill('Click at volume 0'))
  })
  test.each<[string, Beat]>([['an event', Metronome], ['a ref', WithRef], ['a child with its own event', ChildRight], ['the right version of the first mistake', HiddenRight]])('%s: a steady beat, with the newest volume', (_, Component) => {
    expect(dragVolume(Component)).toEqual([4, 9, 14, 19].map((v) => `Click at volume ${v}`))
  })
  test('an event handed to a child silences it again', () => {
    expect(dragVolume(ChildWrong)).toEqual([])
  })
})

test('a new tempo starts the timer again; hidden in an event, it does not', () => {
  const beats = (Component: Beat) => {
    logged.length = 0
    const { rerender, unmount } = render(<Component bpm={120} volume={5} />)
    rerender(<Component bpm={60} volume={5} />)
    pass(2000)
    expect(document.body.textContent).toMatch(/60|Beats: 2/)
    unmount()
    const count = logged.length
    pass(5000)
    expect(logged).toHaveLength(count)
    return count
  }
  expect(beats(Metronome)).toBe(2)
  expect(beats(HiddenRight)).toBe(2)
  expect(beats(HiddenWrong)).toBe(4)
})

test('the page: the sliders reach the metronome, also in Strict Mode', () => {
  render(<StrictMode><PracticeRoom /></StrictMode>)
  fireEvent.change(screen.getByRole('slider', { name: /Volume/ }), { target: { value: '9' } })
  fireEvent.change(screen.getByRole('slider', { name: /Tempo/ }), { target: { value: '60' } })
  pass(2000)
  expect(logged).toEqual(['Click at volume 9', 'Click at volume 9'])
  expect(screen.getByText('Beats: 2')).toBeInTheDocument()
})

test('the practice log notes the song that was left, with the newest tempo and the newest function', () => {
  const first = vi.fn(), newest = vi.fn()
  const { rerender, unmount } = render(<StrictMode><PracticeLog song="Blues" bpm={80} save={first} /></StrictMode>)
  pass(60_000)
  rerender(<StrictMode><PracticeLog song="Blues" bpm={96} save={newest} /></StrictMode>)
  rerender(<StrictMode><PracticeLog song="Waltz" bpm={96} save={newest} /></StrictMode>)
  expect(newest.mock.calls).toEqual([[{ song: 'Blues', seconds: 60, bpm: 96 }]])
  pass(5000)
  unmount()
  expect(newest).toHaveBeenCalledTimes(1)
  expect(first).not.toHaveBeenCalled()
})

test('goodbye to the wrong room, and to the right one', () => {
  const move = (Rehearsal: typeof GoodbyeRight) => {
    logged.length = 0
    const { rerender, unmount } = render(<Rehearsal room="Room 1" instrument="cello" />)
    rerender(<Rehearsal room="Room 2" instrument="cello" />)
    const seen = [...logged]
    unmount()
    return seen
  }
  expect(move(GoodbyeWrong)).toEqual(['Joined Room 1', 'Left Room 2 with the cello', 'Joined Room 2'])
  expect(move(GoodbyeRight)).toEqual(['Joined Room 1', 'Left Room 1 with the cello', 'Joined Room 2'])
})

test('two beats before the next render: the event loses one', () => {
  const { unmount } = render(<NeedlessWrong bpm={120} />)
  pass(1000)
  expect(screen.getByText('Beats: 1')).toBeInTheDocument()
  unmount()
  render(<NeedlessRight bpm={120} />)
  pass(1000)
  expect(screen.getByText('Beats: 2')).toBeInTheDocument()
})

test('questions: the argument is old and the event reads new; the hidden room stays the first', () => {
  const songs = render(<SongPage song="Blues" />)
  pass(500)
  songs.rerender(<SongPage song="Waltz" />)
  pass(500)
  expect(logged).toEqual(['Blues Waltz'])
  songs.unmount()
  pass(1000)
  logged.length = 0
  const room = render(<RoomQuestion room="Room 1" muted={false} />)
  room.rerender(<RoomQuestion room="Room 2" muted={false} />)
  pass(1000)
  expect(screen.getByText('Rehearsing in Room 2')).toBeInTheDocument()
  expect(logged).toEqual(['A note from Room 1'])
  room.rerender(<RoomQuestion room="Room 2" muted />)
  pass(1000)
  expect(logged).toHaveLength(1)
})

test('every kind of effect may call it, and its cleanup reads the newest render', () => {
  const seen: string[] = []
  function Probe({ song }: { song: string }) {
    const read = useEffectEvent((when: string) => { seen.push(`${when}: ${song}`) })
    useInsertionEffect(() => { read('insertion'); return () => read('insertion cleanup') }, [song])
    useLayoutEffect(() => { read('layout'); return () => read('layout cleanup') }, [song])
    useEffect(() => { read('effect'); return () => read('effect cleanup') }, [song])
    return null
  }
  const { rerender } = render(<Probe song="Blues" />)
  expect(seen.splice(0)).toEqual(['insertion: Blues', 'layout: Blues', 'effect: Blues'])
  rerender(<Probe song="Waltz" />)
  expect(seen).toHaveLength(6)
  expect(seen.every((line) => line.endsWith('Waltz'))).toBe(true)
})

test('it is a new function at every render, a click may call it, and rendering may not', () => {
  const functions = new Set<unknown>(), clicked: number[] = []
  /* eslint-disable react-hooks/rules-of-hooks -- wrong on purpose */
  function Click({ n }: { n: number }) {
    const read = useEffectEvent(() => { clicked.push(n) })
    functions.add(read)
    return <button onClick={() => read()}>Click</button>
  }
  function Rendering() {
    const read = useEffectEvent(() => 5)
    return <p>{read()}</p>
  }
  /* eslint-enable */
  const { rerender } = render(<Click n={1} />)
  rerender(<Click n={2} />)
  expect(functions.size).toBe(2)
  fireEvent.click(screen.getByRole('button'))
  expect(clicked).toEqual([2])
  vi.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => render(<Rendering />)).toThrow("can't be called during rendering")
  expect(() => renderToString(<Rendering />)).toThrow("can't be called during rendering")
})

test('the lint rule', async () => {
  vi.useRealTimers()
  const folder = 'src/content/lessons/effect-events/samples', eslint = new ESLint()
  const code = (file: string) => readFileSync(`${folder}/${file}`, 'utf8')
  // Under the name of a sample for which no rule is switched off.
  const messages = async (text: string) => (await eslint.lintText(text, { filePath: `${folder}/metronome.tsx` }))[0]!.messages.map((m) => m.message).join('\n')
  const good = code('metronome.tsx')
  expect(await messages(good)).toBe('')
  expect(await messages(good.replace('[bpm]', '[bpm, onBeat]'))).toContain('must not be included in the dependency array')
  expect(await messages(good.replace('<p>', '<p onClick={() => onBeat()}>'))).toContain('can only be called from Effects and Effect Events')
  expect(await messages(good.replace('return <p>', 'onBeat()\n  return <p>'))).toContain('can only be called from Effects and Effect Events')
  expect(await messages(code('metronome-2.tsx').replace(/.*eslint-disable.*\n/, ''))).toContain("missing dependency: 'volume'")
  expect(await messages(code('mistake-child-wrong.tsx'))).toContain('cannot be assigned to a variable or passed down')
  // Nothing warns about these.
  for (const file of ['mistake-hidden-wrong.tsx', 'mistake-goodbye-wrong.tsx', 'question-room.tsx', 'with-ref.tsx']) expect(await messages(code(file)), file).toBe('')
}, 60_000)
