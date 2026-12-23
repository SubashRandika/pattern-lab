import { act, fireEvent, within } from '@testing-library/react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { Fold } from './samples/fold'
import HutPage from './samples/hut-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])

test('each part runs where the visualization says, and the click asks nothing of the server', async () => {
  const { payload, errors, page } = await renderServer(<HutPage />, { Fold: logged(Fold) })
  expect(errors).toEqual([])
  expect(takeRuns()).toEqual(claimed('page', 'notes', 'payload'))
  // The payload: the finished notes, and Fold only as a reference with its props.
  expect(payload).toContain('I["Fold"')
  expect(payload).toContain('"title":"The way up"')
  expect(payload).toContain('The last hour is steep.')
  expect(payload).not.toContain('RouteNotes')

  const tree = await page()
  const host = document.body.appendChild(document.createElement('div'))
  host.innerHTML = renderToString(tree)
  expect(takeRuns()).toEqual(claimed('html'))
  expect(host).toHaveTextContent('Stone Hut24 bedsThe way up')
  expect(host).not.toHaveTextContent('steep')

  const failed = vi.fn()
  const root = await act(async () => hydrateRoot(host, tree, { onRecoverableError: failed }))
  expect(takeRuns()).toEqual(claimed('browser'))
  expect(failed).not.toHaveBeenCalled()

  const asked = vi.spyOn(globalThis, 'fetch')
  fireEvent.click(within(host).getByRole('button', { name: 'The way up' }))
  expect(takeRuns()).toEqual(claimed('click'))
  expect(host).toHaveTextContent('Take care: Loose rock after rain.')
  expect(asked).not.toHaveBeenCalled()

  act(() => root.unmount())
  host.remove()
})

test('only the payload claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['payload']))
