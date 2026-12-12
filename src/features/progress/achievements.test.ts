import { describe, expect, test } from 'vitest'
import type { Evidence } from '@/engines/progress/evidence'
import { coreSections } from '@/lib/sections'
import { completed, on, opened, ran, scored } from '@/test/evidence'
import { threePath, threeTopics as topics } from '@/test/topics'
import { achievements } from './achievements'

const paths = [threePath]
const day = '2026-01-01'
const earned = (...evidence: Evidence[]) => achievements(evidence, topics, paths).filter((a) => a.day).map((a) => a.id)
const proficient = (lesson: string, on = day) => [...completed(7, on, lesson), scored(80, on, [], lesson)]
const mastered = (lesson: string, on = day) => [...proficient(lesson, on), ran(7, on, false, lesson)]

test('a new learner has none, and every one says how to earn it', () => {
  expect(earned()).toEqual([])
  for (const a of achievements([], topics, paths)) expect(a.how).toMatch(/\.$/)
})
test('activity in a lesson that no longer exists earns nothing', () => expect(earned(...mastered('gone'))).toEqual([]))

describe('each is earned by its own condition, and not just before it', () => {
  test('first pattern', () => expect(earned(opened(day, 'render-props'))).toEqual(['first-pattern']))
  test('first visual experiment', () => {
    expect(earned(...completed(2, day, 'render-props'))).not.toContain('first-experiment')
    expect(earned(on(day, { type: 'section-completed', lessonId: 'render-props', section: 'visualize' }))).toContain('first-experiment')
  })
  test('first challenge, without help', () => {
    expect(earned(ran(6, day, false, 'render-props'), ran(7, day, true, 'render-props'))).not.toContain('first-challenge')
    expect(earned(ran(7, day, false, 'render-props'))).toContain('first-challenge')
  })
  test('composition explorer: two patterns about composing or communicating', () => {
    const one = completed(7, day, 'compound-components')
    expect(earned(...one, ...completed(6, day, 'render-props'))).not.toContain('composition-explorer')
    expect(earned(...one, ...completed(7, day, 'state-reducer'))).not.toContain('composition-explorer')
    expect(earned(...one, ...completed(7, day, 'render-props'))).toContain('composition-explorer')
  })
  test('proficient', () => {
    expect(earned(...completed(7, day, 'render-props'), scored(79, day, [], 'render-props'))).not.toContain('proficient')
    expect(earned(...proficient('render-props'))).toContain('proficient')
  })
  test('master, and the state specialist only for a state pattern', () => {
    expect(earned(...proficient('render-props'))).not.toContain('master')
    expect(earned(...mastered('render-props'))).toContain('master')
    expect(earned(...mastered('render-props'))).not.toContain('state-specialist')
    expect(earned(...mastered('state-reducer'))).toContain('state-specialist')
  })
  test('learning path: every lesson at Proficient', () => {
    const two = [...proficient('compound-components'), ...proficient('render-props')]
    expect(earned(...two)).not.toContain('path')
    expect(earned(...two, ...proficient('state-reducer'))).toContain('path')
  })
})
test('remembers the day it was earned', () => {
  const list = achievements([...mastered('render-props', '2026-01-03'), ...mastered('state-reducer', '2026-01-09')], topics, paths)
  expect(list.find((a) => a.id === 'master')?.day).toBe('2026-01-03')
  expect(list.find((a) => a.id === 'state-specialist')?.day).toBe('2026-01-09')
})
test('a short lesson counts once all of its own sections are done, and in a path at Proficient', () => {
  const short = { ...topics[0]!, sections: coreSections.slice() }
  const evidence = [...coreSections.slice(0, 4).map((section) => on(day, { type: 'section-completed', lessonId: short.id, section })), scored(80, day, [], short.id)]
  const got = achievements([...evidence, ...completed(7, day, 'render-props')], [short, topics[1]!], [{ ...threePath, lessons: [short.id] }]).filter((a) => a.day).map((a) => a.id)
  expect(got).toEqual(expect.arrayContaining(['composition-explorer', 'proficient', 'path']))
})
