import { act, fireEvent, render, screen } from '@testing-library/react'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { afterEach, describe, expect, test, vi } from 'vitest'
import * as rehearsals from './samples/features/rehearsals'
import { RehearsalCard as LayeredCard } from './samples/layers/components/rehearsal-card'

const root = resolve('src/content/guides/features-or-layers/samples')
const read = (file: string) => readFileSync(resolve(root, file), 'utf8')
/** Every file of the samples that `file` needs, with the file itself. */
function needs(file: string): string[] {
  const own = [...read(file).matchAll(/from '(\.[^']+)'/g)].flatMap(([, to]) => {
    const path = resolve(root, dirname(file), to!)
    return needs(relative(root, ['.ts', '.tsx'].map((end) => path + end).find(existsSync)!).replaceAll('\\', '/'))
  })
  return [...new Set([file, ...own])]
}
afterEach(() => vi.unstubAllGlobals())

describe.each([['layers', LayeredCard], ['features', rehearsals.RehearsalCard]])('%s', (_, Card) => {
  test.each([['10', 'Come in.'], ['15', 'Come in.'], ['30', 'Wait for a break.']])('%s minutes: “%s”', async (minutes, text) => {
    const fetch = vi.fn(async () => new Response())
    vi.stubGlobal('fetch', fetch)
    render(<Card id={4} start="19:30" />)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    fireEvent.change(screen.getByLabelText('Minutes late'), { target: { value: minutes } })
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Tell the choir' })))
    expect(fetch).toHaveBeenCalledWith('https://api.choir.example/rehearsals/4/late', { method: 'POST', body: JSON.stringify({ minutes: Number(minutes) }) })
    expect(screen.getByRole('status')).toHaveTextContent(text)
  })
})

test('the same three files, in three folders or in one, and the server in one more file', () => {
  const layers = needs('layers/components/rehearsal-card.tsx').sort()
  const features = needs('features/rehearsals/card.tsx').sort()
  expect(layers).toEqual(['layers/components/rehearsal-card.tsx', 'layers/data/api.ts', 'layers/data/rehearsals.ts', 'layers/rules/lateness.ts'])
  expect(features).toEqual(['features/rehearsals/card.tsx', 'features/rehearsals/data.ts', 'features/rehearsals/lateness.ts', 'shared/api.ts'])
  const code = (file: string) => read(file).split('\n').filter((line) => !/^\/\/|^import .* from '\./.test(line)).join('\n')
  expect(new Set(features.map(code))).toEqual(new Set(layers.map(code)))
})

test('the entry shows the card alone', () => {
  expect(Object.keys(rehearsals)).toEqual(['RehearsalCard'])
})
