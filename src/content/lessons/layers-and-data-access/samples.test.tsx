import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { act, render, screen } from '@testing-library/react'
import { ESLint, type Linter } from 'eslint'
import { readFileSync } from 'node:fs'
import ts from 'typescript'
import tseslint from 'typescript-eslint'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import { ClaimButton } from './samples/components/claim-button'
import { ClaimButton as ClaimButton1 } from './samples/components/claim-button-1'
import { FoundList } from './samples/components/found-list'
import { FoundList as FoundList1 } from './samples/components/found-list-1'
import { FoundCount } from './samples/components/mistake-passage-right'
import { claimMessage } from './samples/components/question-result'
import { claimItem, getItems } from './samples/data/items'
import * as emptyRight from './samples/data/mistake-empty-right'
import * as emptyWrong from './samples/data/mistake-empty-wrong'
import * as words from './samples/data/mistake-words-wrong'
import { getPhoto } from './samples/data/question-photo'
import * as recap from './samples/data/recap'
import { keptUntil } from './samples/rules/item'
import { itemService } from './samples/services/mistake-passage-wrong'

const rows = [
  { item_no: 1, label: 'Red umbrella', found_at: '2026-12-01T10:00:00Z', state: 'S' },
  { item_no: 2, label: 'Blue scarf', found_at: '2026-12-02T10:00:00Z', state: 'C' },
]
const renamed = rows.map(({ found_at, ...row }) => ({ ...row, found_on: found_at }))
const answer = (body: unknown, status = 200) => vi.stubGlobal('fetch', vi.fn(async () => Response.json(body, { status })))
afterEach(() => vi.unstubAllGlobals())
const show = async (tree: React.ReactNode, client = {}) => {
  const { errors, page } = await renderServer(tree, client)
  if (!errors.length) render(<>{await page()}</>)
  return errors
}
const claim = async () => act(async () => screen.getByRole('button', { name: 'Claim it' }).click())

describe('the problem', () => {
  test('1: a renamed field shows Invalid Date, without any error', async () => {
    answer(rows)
    expect(await show(<FoundList1 />)).toEqual([])
    expect(screen.getByRole('listitem')).toHaveTextContent('Red umbrella, found on 01/12/2026')
    answer(renamed)
    expect(await show(<FoundList1 />)).toEqual([])
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('Red umbrella, found on Invalid Date')
  })
  test.each([[200, 'It is yours.'], [409, 'Someone else has claimed it.'], [500, 'It is yours.']])('2: %i says “%s”', async (status, text) => {
    answer({}, status)
    render(<ClaimButton1 id={1} />)
    await claim()
    expect(screen.getByRole('status')).toHaveTextContent(text)
  })
})

describe('with layers', () => {
  test('the list shows the date and how long an item is kept', async () => {
    answer(rows)
    expect(await show(<FoundList />, { ClaimButton })).toEqual([])
    expect(screen.getByRole('listitem')).toHaveTextContent('Red umbrella, found on 01/12/2026. We keep it until 01/03/2027.')
    expect(screen.getByRole('button', { name: 'Claim it' })).toBeInTheDocument()
  })
  test('after the rename, a change in data/items.ts alone repairs the page', async () => {
    answer(renamed)
    expect((await getItems())[0]!.foundAt.getTime()).toBeNaN()
    const source = readFileSync('src/content/lessons/layers-and-data-access/samples/data/items.ts', 'utf8')
    expect(source.match(/found_at/g)).toHaveLength(2) // the type, and toItem
    const { outputText } = ts.transpileModule(source.replaceAll('found_at', 'found_on'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } })
    const changed = {} as { getItems: typeof getItems }
    new Function('exports', outputText)(changed)
    answer(rows); const before = await getItems()
    answer(renamed); expect(await changed.getItems()).toEqual(before)
  })
  test('the rule needs no server and no React', () => {
    const item = { id: 1, name: 'Hat', foundAt: new Date(2026, 0, 1), claimed: false }
    expect(keptUntil(item)).toEqual(new Date(2026, 3, 1))
    expect(item.foundAt).toEqual(new Date(2026, 0, 1))
  })
  test('an expected answer is returned, and another failure is an error', async () => {
    answer({}); expect(await claimItem(1)).toBe('claimed')
    expect(fetch).toHaveBeenCalledWith('https://api.lost.example/items/1/claim', { method: 'POST' })
    answer({}, 409); expect(await claimItem(1)).toBe('too-late')
    answer({}, 500); await expect(claimItem(1)).rejects.toThrow('The claim answered 500')
    answer({}, 503); await expect(getItems()).rejects.toThrow('The items answered 503')
  })
  test.each([[200, 'It is yours.'], [409, 'Someone else has claimed it.'], [500, 'That did not work. Please try again.']])('the button: %i says “%s”', async (status, text) => {
    answer({}, status)
    render(<ClaimButton id={1} />)
    await claim()
    expect(screen.getByRole('status')).toHaveTextContent(text)
  })
  test('a list that cannot be loaded is an error of the page', async () => {
    answer({}, 500)
    expect(await show(<FoundList />, { ClaimButton })).toEqual(['The items answered 500'])
  })
  test('TanStack Query can use getItems as it is', async () => {
    answer(rows)
    const Names = () => useQuery({ queryKey: ['items'], queryFn: getItems }).data?.map((item) => <p key={item.id}>{item.name}</p>)
    render(<QueryClientProvider client={new QueryClient()}><Names /></QueryClientProvider>)
    expect(await screen.findByText('Red umbrella')).toBeInTheDocument()
  })
  test('the recap', async () => {
    answer(rows)
    expect(await show(<recap.FoundList />)).toEqual([])
    expect(screen.getAllByRole('listitem').map((n) => n.textContent)).toEqual(['Red umbrella', 'Blue scarf'])
  })
})

test('mistakes', async () => {
  answer(rows)
  expect(await itemService.getItems()).toEqual(await getItems())
  await show(<FoundCount />)
  expect(screen.getByText('2 things were handed in')).toBeInTheDocument()
  answer(['Monday']); expect(await emptyWrong.getOpenDays()).toEqual(await emptyRight.getOpenDays())
  answer({}, 500)
  expect(await emptyWrong.getOpenDays()).toEqual([])
  await expect(emptyRight.getOpenDays()).rejects.toThrow('500')
  expect(await words.claimItem(1)).toBe('That did not work. Please try again.')
})

test('questions', async () => {
  answer({}, 503)
  expect(await claimMessage(12)).toBe('Please try again.')
  expect(await getPhoto(12)).toBeNull()
  answer({}, 404); expect(await getPhoto(12)).toBeNull()
})

test('ESLint can report fetch outside data', async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: [
    { files: ['**/*.{ts,tsx}'], languageOptions: { parser: tseslint.parser as Linter.Parser, parserOptions: { ecmaFeatures: { jsx: true } } } },
    { files: ['**/components/**'], rules: { 'no-restricted-globals': ['error', 'fetch'] } },
  ] })
  const results = await eslint.lintFiles(['src/content/lessons/layers-and-data-access/samples/{components,data}/*.{ts,tsx}'])
  expect(results.length).toBeGreaterThan(8)
  expect(results.filter((r) => r.messages.length).map((r) => r.filePath.split(/[\\/]/).at(-1)).sort()).toEqual(['claim-button-1.tsx', 'found-list-1.tsx'])
})
