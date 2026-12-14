import { act, fireEvent, render, screen } from '@testing-library/react'
import { useReducer, type Dispatch } from 'react'
import { expect, test, vi } from 'vitest'
import { log, logged, logRuns, takeRuns } from '@/test/run-log'
import { Player } from './samples/player'
import { createPlayer, playerReducer, type Action } from './samples/reducer'
import { songs } from './samples/songs'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/reducer', async (original) => {
  const actual = await original<typeof import('./samples/reducer')>()
  return { ...actual, createPlayer: logged(actual.createPlayer), playerReducer: logged(actual.playerReducer) }
})

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const said = (id: string) => {
  const [title, how] = step(id).set!.state!.value!.split(', ')
  return `${how === 'playing' ? 'Playing' : 'Paused'}: ${title}`
}

test('React runs what the visualization says', () => {
  render(<Player />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(screen.getByText(said('first'))).toBeVisible()

  fireEvent.click(screen.getByRole('button', { name: 'Next' }))
  expect(takeRuns()).toEqual(step('render').runs)
  expect(screen.getByText(said('render'))).toBeVisible()

  fireEvent.click(screen.getByRole('button', { name: 'Slow Rivers' }))
  expect(takeRuns()).toEqual(step('choose').runs)
  expect(screen.getByText(said('choose'))).toBeVisible()

  fireEvent.click(screen.getByRole('button', { name: 'Slow Rivers' }))
  expect(takeRuns()).toEqual(step('same').runs)
  expect(screen.getByText(said('same'))).toBeVisible()
})

test('dispatch returns before the reducer runs', () => {
  let send!: Dispatch<Action>
  function Probe() {
    const [state, dispatch] = useReducer(playerReducer, songs, createPlayer)
    send = dispatch
    return <p>{state.currentId}</p>
  }
  render(<Probe />)
  takeRuns()
  act(() => {
    send({ type: 'skipped' })
    log('dispatch returned')
  })
  expect(takeRuns()).toEqual(['dispatch returned', 'Probe', 'playerReducer'])
})

test('only the click claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['click']))
