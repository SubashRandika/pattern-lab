import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { DeskPage } from './samples/desk-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const words: Record<string, string> = { 'rgb(255, 255, 255)': 'white', 'rgb(11, 13, 18)': 'black' }
const ground = (element: Element) => words[getComputedStyle(element).backgroundColor]
const html = document.documentElement

afterEach(() => { delete html.dataset.theme })

test('the desk does what each step of the visualization says', () => {
  takeRuns()
  render(<DeskPage />)
  expect(takeRuns()).toEqual(step('start').runs)
  const panel = screen.getByRole('heading', { name: 'Winter Sky' }).parentElement!, foyer = screen.getByText('Next show: 20:00').parentElement!
  const shows = (id: string) => {
    const { html: page, tokens, panel: panelWords, foyer: foyerWords } = step(id).set!
    if (page?.value) expect(`theme: ${html.dataset.theme}`).toBe(page.value)
    if (tokens?.value) expect(`page: ${ground(document.body)}`).toBe(tokens.value)
    if (panelWords?.value) expect(ground(document.body)).toBe(panelWords.value)
    if (foyerWords?.value) expect(ground(foyer)).toBe(foyerWords.value)
  }
  shows('start')
  expect(getComputedStyle(html).colorScheme).toBe('light dark')

  fireEvent.click(screen.getByRole('button', { name: 'Lamps' }))
  expect(takeRuns()).toEqual(step('lamps').runs)
  const menu = screen.getByRole('group', { name: 'Lamps' })
  expect(menu.parentElement).toBe(document.body)
  expect(`open, ${ground(menu)}`).toBe(step('lamps').set!.menu!.value)

  fireEvent.click(screen.getByRole('radio', { name: 'Dark' }))
  expect(takeRuns()).toEqual(step('choose').runs)
  shows('write')
  shows('second')
  shows('follow')
  expect(getComputedStyle(panel).color).toBe('rgb(242, 184, 174)')
  expect(`open, ${ground(menu)}`).toBe(step('follow').set!.menu!.value)
  expect(ground(foyer)).toBe('white')
})
