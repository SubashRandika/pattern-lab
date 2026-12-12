import { describe, expect, test } from 'vitest'
import { threeTopics as topics } from '@/test/topics'
import { applyFilters, noFilters, parseFilters, toSearch } from './filter'

const titles = (search: string, level: () => string = () => 'Not Started') => applyFilters(topics, parseFilters(search), level).map((t) => t.title)

describe('finding patterns', () => {
  test('shows everything by default', () => expect(titles('')).toEqual(['Compound Components', 'Render Props', 'State Reducer']))
  test.each([
    ['title', '?q=reducer', ['State Reducer']],
    ['another name', '?q=function+as+children', ['Render Props']],
    ['any case and spacing', '?q=++RENDER++props+', ['Render Props']],
    ['words in any order', '?q=props+render', ['Render Props']],
    ['category name', '?q=communication', ['Render Props']],
    ['nothing', '?q=zzz', []],
  ])('searches by %s', (_, search, found) => expect(titles(search)).toEqual(found))
  test.each([
    ['category', '?category=state', ['State Reducer']],
    ['difficulty', '?difficulty=intermediate', ['Compound Components', 'Render Props']],
    ['duration', '?time=short', ['Render Props']],
    ['longer duration', '?time=long', ['Compound Components', 'State Reducer']],
    ['a second type that also fits', '?type=logic-reuse', ['Render Props']],
    ['type with no matches', '?type=react-api', []],
    ['two filters together', '?difficulty=intermediate&category=composition', ['Compound Components']],
  ])('filters by %s', (_, search, found) => expect(titles(search)).toEqual(found))
  test('filters by learning status', () => {
    const level = ({ id }: { id: string }) => (id === 'render-props' ? 'Exploring' : 'Not Started')
    expect(applyFilters(topics, parseFilters('?status=Exploring'), level).map((t) => t.id)).toEqual(['render-props'])
  })
  test.each([
    ['shortest first', '?sort=time', ['Render Props', 'Compound Components', 'State Reducer']],
    ['easiest first', '?sort=difficulty', ['Compound Components', 'Render Props', 'State Reducer']],
    ['by name', '?sort=title', ['Compound Components', 'Render Props', 'State Reducer']],
  ])('sorts %s', (_, search, found) => expect(titles(search)).toEqual(found))
  test('sorting leaves the original list alone', () => {
    const before = topics.map((t) => t.id)
    titles('?sort=time')
    expect(topics.map((t) => t.id)).toEqual(before)
  })
})

describe('filters in the address', () => {
  test('ignores values it does not know', () => expect(parseFilters('?difficulty=impossible&sort=random&view=cube&status=Wizard')).toEqual(noFilters))
  test('leaves defaults out', () => expect(toSearch(noFilters)).toBe(''))
  test('round trips', () => {
    const search = '?q=a+%26+b&difficulty=advanced&sort=time&view=list'
    expect(toSearch(parseFilters(search))).toBe(search)
  })
})
