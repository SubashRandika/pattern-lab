import { fireEvent, render, screen } from '@testing-library/react'
import { Profiler, useCallback, useState } from 'react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { fullBody } from './samples/plans'
import { Workout } from './samples/workout'
import { Workout as WithEffects } from './samples/workout-2'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
/** What the diagram shows for a node after a step: its value stays until a later step changes it. */
const drawn = (id: string, node: string) => scene.steps.slice(0, scene.steps.findIndex((s) => s.id === id) + 1).findLast((s) => s.set?.[node]?.value !== undefined)!.set![node]!.value!
/** “Plank, set 3 of 2” on the diagram is “Plank” and “Set 3 of 2” on the page. */
const looksLike = (value: string) => value.split(', ').map((part, i) => (i === 0 ? part : part[0]!.toUpperCase() + part.slice(1)))

/** Each pass React makes after the last click: what it ran, and what the page then said. */
function lastClick(Shown: typeof Workout) {
  const passes: { runs: string[]; text: string }[] = []
  function PlanPage() {
    const [saved, setSaved] = useState(0)
    // Stable, so that the version with effects does not save again and again.
    const save = useCallback(() => setSaved((n) => n + 1), [])
    return (
      <Profiler id="page" onRender={() => passes.push({ runs: takeRuns(), text: document.body.textContent ?? '' })}>
        <p>{saved} saved</p>
        <Shown plan={fullBody} onFinish={save} />
      </Profiler>
    )
  }
  render(<PlanPage />)
  const done = () => fireEvent.click(screen.getByRole('button', { name: 'Done' }))
  for (let i = 0; i < 9; i++) done()
  expect(screen.getByRole('heading')).toHaveTextContent('Plank')
  expect(screen.getByText(/^Set/)).toHaveTextContent('Set 2 of 2')
  passes.length = 0
  takeRuns()
  done()
  return passes
}

test('with effects, React makes the passes that the diagram shows, in that order', () => {
  const passes = lastClick(WithEffects)
  const ids = ['click', 'next', 'end', 'tell']
  expect(passes.map((p) => p.runs)).toEqual(ids.map((id) => step(id).runs))
  ids.forEach((id, i) => {
    for (const part of looksLike(drawn(id, 'workout'))) expect(passes[i]!.text).toContain(part)
    expect(passes[i]!.text).toContain(drawn(id, 'page'))
  })
})

test('with the handler, one pass does it all', () => {
  const passes = lastClick(Workout)
  expect(passes.map((p) => p.runs)).toEqual([step('handler').runs])
  expect(passes[0]!.text).toContain(drawn('handler', 'workout'))
  expect(passes[0]!.text).toContain(drawn('handler', 'page'))
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
