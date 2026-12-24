import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { kitchen } from './samples/kitchen'
import { KitchenPage } from './samples/kitchen-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))
const shown = () => screen.queryAllByRole('listitem').map((item) => item.textContent!.split(',')[0])
const says = (text: string) => expect(screen.getByRole('status')).toHaveTextContent(text)

test('the page does what each step of the visualization says', async () => {
  const load = vi.spyOn(kitchen, 'loadOrders')
  takeRuns()
  render(<KitchenPage />)
  expect(takeRuns()).toEqual(claimed('listen'))
  says('Connecting…')
  expect(load).not.toHaveBeenCalled()

  await wait(300)
  expect(load).toHaveBeenCalledTimes(1)
  expect(takeRuns()).toEqual([])
  expect(claimed('ask')).toBeUndefined()

  kitchen.order()
  await wait(100)
  expect(takeRuns()).toEqual(claimed('early'))
  expect(shown()).toEqual(['Fish'])
  says('Connecting…')

  await wait(400)
  expect(takeRuns()).toEqual(claimed('copy'))
  expect(shown()).toEqual(['Soup', 'Pasta', 'Fish'])
  says('Live')

  act(() => kitchen.setWifi(false))
  expect(takeRuns()).toEqual(claimed('break'))
  says('No connection. New orders may be missing.')
  kitchen.order()
  await wait(1000)
  expect(takeRuns()).toEqual([])
  expect(shown()).toEqual(['Soup', 'Pasta', 'Fish'])

  kitchen.setWifi(true)
  await wait(300)
  expect(load).toHaveBeenCalledTimes(2)
  await wait(500)
  expect(takeRuns()).toEqual(claimed('back'))
  expect(shown()).toEqual(['Soup', 'Pasta', 'Fish', 'Salad'])
  says('Live')
})

test('a message that comes twice runs the page once more, and one that comes a third time does not', async () => {
  render(<KitchenPage />)
  await wait(1000)
  takeRuns()
  kitchen.order(3)
  await wait(100)
  expect(takeRuns()).toEqual(['KitchenPage'])
  const list = shown()
  await wait(100)
  expect({ runs: takeRuns(), shown: shown() }).toEqual({ runs: claimed('twice'), shown: list })
  await wait(100)
  expect({ runs: takeRuns(), shown: shown() }).toEqual({ runs: [], shown: list })
})
