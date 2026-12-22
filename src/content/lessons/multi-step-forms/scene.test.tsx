import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { AdoptionForm } from './samples/adoption-form'
import { inbox } from './samples/rescue'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const field = (name: string) => screen.getByLabelText(name) as HTMLInputElement

beforeEach(() => {
  inbox.wait = 10
  inbox.received = []
})

test('the form does what each step of the visualization says', async () => {
  const user = userEvent.setup()
  render(<AdoptionForm send={inbox.send} />)
  await user.type(field('Your name'), 'Ana')
  await user.type(field('Email'), 'ana@example.com')
  await user.click(screen.getByRole('button', { name: 'Next' }))
  await user.click(field('A house'))
  await user.click(field('It has a garden'))
  takeRuns()

  // Next with the fence empty: the browser stops the form, and nothing runs.
  await user.click(screen.getByRole('button', { name: 'Next' }))
  expect(takeRuns()).toEqual([])
  expect(screen.getByRole('heading').textContent).toBe('Your home')

  // An answer adds a step: the current step keeps its name.
  await user.type(field('Height of the fence in cm'), '120')
  takeRuns()
  await user.click(field('I have other pets'))
  expect(takeRuns()).toEqual(claimed('tick'))
  expect(screen.getByRole('heading').textContent).toBe('Your home')

  // Next: a new StepForm with the pets, and the focus on its heading.
  await user.click(screen.getByRole('button', { name: 'Next' }))
  expect(takeRuns()).toEqual(claimed('next'))
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Your other pets' }))

  // Only what applies: the home becomes a flat, and the fence is not sent.
  await user.click(screen.getByRole('button', { name: 'Back' }))
  await user.click(field('A flat'))
  await user.click(field('I have other pets'))
  await user.click(screen.getByRole('button', { name: 'Next' }))
  expect(screen.getByRole('heading').textContent).toBe('Check and send')
  expect(screen.queryByText(/fence/)).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Send' }))
  await act(() => new Promise((resolve) => setTimeout(resolve, 30)))
  expect(inbox.received).toEqual([{ name: 'Ana', email: 'ana@example.com', home: 'flat', otherPets: false }])
})

test('steps that claim what runs are these', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['tick', 'next']))
