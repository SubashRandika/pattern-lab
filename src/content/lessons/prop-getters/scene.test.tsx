import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { CropButton } from './samples/crop-button'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
/** What the diagram shows for a node after a step: its value stays until a later step changes it. */
const drawn = (id: string, node: string) => scene.steps.slice(0, scene.steps.findIndex((s) => s.id === id) + 1).findLast((s) => s.set?.[node]?.value !== undefined)!.set![node]!.value!

test('React runs what the visualization says, and the page shows it', async () => {
  const user = userEvent.setup()
  render(<CropButton />)
  const button = screen.getByRole('button', { name: 'Crop' })
  const agrees = (id: string) => {
    expect(takeRuns()).toEqual(step(id).runs)
    const shown = drawn(id, 'tooltip') === 'shown'
    expect(screen.queryByRole('tooltip')).toEqual(shown ? screen.getByText('Cut off the edges of the photo') : null)
    expect(String(shown)).toBe(drawn(id, 'open'))
    expect(screen.queryByText('Drag the corners, then press Enter') !== null).toBe(drawn(id, 'page') === 'help shown')
  }

  agrees('first')
  const tooltip = screen.getByText('Cut off the edges of the photo')
  expect(button.getAttribute('aria-describedby')).toBe(`crop-key ${tooltip.id}`)
  expect(button).toHaveAccessibleDescription('Shortcut: C Cut off the edges of the photo')
  expect(tooltip).toHaveClass('tip')

  await user.hover(button)
  agrees('hover')
  await user.unhover(button)
  agrees('leave')
  await user.tab()
  expect(button).toHaveFocus()
  agrees('focus')
  await user.keyboard('{Escape}')
  agrees('escape')
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
