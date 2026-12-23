import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useEffect, useState } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { describeSample } from '@/test/describe-sample'
import type { Action, Score } from './samples/scores'
import { totalOf } from './samples/scores'
import { ScoresProvider, useScores } from './samples/use-scores'

type Bug = 'no bonus at 50' | 'undoes the first' | 'changes its state'

/** The rules with one bug. */
const broken = (bug: Bug) => (scores: Score[], action: Action): Score[] => {
  if (action.type === 'undone') return bug === 'undoes the first' ? scores.slice(1) : scores.slice(0, -1)
  const extra = action.points > 50 || (action.points === 50 && bug !== 'no bonus at 50') ? 10 : 0
  const score = { player: action.player, points: action.points + extra }
  if (bug !== 'changes its state') return [...scores, score]
  scores.push(score)
  return scores
}
const withBug = (bug: Bug, load: () => Promise<unknown>) => () => {
  vi.doMock('./samples/scores', () => ({ scoresReducer: broken(bug), totalOf }))
  return load()
}
const withoutBug = (load: () => Promise<unknown>) => () => {
  vi.doUnmock('./samples/scores')
  return load()
}

// The samples named .test run with our tests too, and pass.
describe('the problem', () => {
  // The page has its rule inside, so the bug comes from the same page built on the broken rules.
  describeSample('one wrong rule fails all three tests', withBug('no bonus at 50', () => {
    vi.doMock('./samples/score-sheet-1', async () => {
      const { ScoreSheet } = await import('./samples/score-sheet')
      const { ScoresProvider } = await import('./samples/use-scores')
      return { ScoreSheet: (props: { players: string[] }) => <ScoresProvider><ScoreSheet {...props} /></ScoresProvider> }
    })
    return import('./samples/score-sheet-1.test')
  }), ['fails', 'fails', 'fails'])
})

describe('the tests notice what is broken', () => {
  const rules = () => import('./samples/scores.test')
  const hook = () => import('./samples/use-scores.test')
  const recap = () => import('./samples/recap')
  describeSample('the bonus: only the tests with 50 points fail', withBug('no bonus at 50', rules), ['fails', 'passes', 'passes', 'fails'])
  describeSample('the wrong score is taken back', withBug('undoes the first', rules), ['passes', 'fails', 'passes', 'passes'])
  describeSample('state changed in place: the hook shows it too', withBug('changes its state', hook), ['fails', 'passes'])
  describeSample('state changed in place: the page shows it too', withBug('changes its state', () => import('./samples/score-sheet.test')), ['fails'])
  describeSample('the recap passes', withoutBug(recap), ['passes', 'passes'])
  describeSample('the recap notices the bonus', withBug('no bonus at 50', recap), ['fails', 'passes'])
  describeSample('the recap notices changed state', withBug('changes its state', recap), ['fails', 'passes'])
})

describe('mistakes', () => {
  describeSample('taken out, wrong: fails for a hook that works', withoutBug(() => import('./samples/mistake-taken-wrong')), ['fails'])
  describeSample('taken out, right', withoutBug(() => import('./samples/mistake-taken-right')), ['passes'])

  describeSample('frozen, wrong: passes for a reducer that changes its state', withBug('changes its state', () => import('./samples/mistake-frozen-wrong')), ['passes'])
  describeSample('frozen, right: notices it', withBug('changes its state', () => import('./samples/mistake-frozen-right')), ['fails'])
  describeSample('frozen, right: passes for the real one', withoutBug(() => import('./samples/mistake-frozen-right')), ['passes'])
  test('on the page, React sees no change, and never shows the score', async () => {
    vi.doMock('./samples/scores', () => ({ scoresReducer: broken('changes its state'), totalOf }))
    vi.resetModules()
    const { ScoreSheet } = await import('./samples/score-sheet')
    const { ScoresProvider } = await import('./samples/use-scores')
    const user = userEvent.setup()
    render(<ScoreSheet players={['Ana']} />, { wrapper: ScoresProvider })
    await user.type(screen.getByLabelText('Points for Ana'), '5')
    for (let i = 0; i < 2; i++) {
      await user.click(screen.getByRole('button', { name: 'Add for Ana' }))
      expect(screen.getByText('Ana: 0')).toBeVisible()
      expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled()
    }
  })

  test('the message', () => {
    expect(() => broken('changes its state')(Object.freeze([{ player: 'Ana', points: 5 }]) as Score[], { type: 'scored', player: 'Ben', points: 8 })).toThrow('Cannot add property 1, object is not extensible')
  })

  describeSample('fake context, wrong: passes without a bonus', withBug('no bonus at 50', () => import('./samples/mistake-fake-wrong')), ['passes'])
  describeSample('fake context, right: notices it', withBug('no bonus at 50', () => import('./samples/mistake-fake-right')), ['fails'])
  describeSample('fake context, right: passes for the real one', withoutBug(() => import('./samples/mistake-fake-right')), ['passes'])
})

describe('questions', () => {
  describeSample('without act, the hook has not run again', withoutBug(() => import('./samples/question-spot')), ['fails'])

  test('rerender keeps the state', () => {
    const { result, rerender } = renderHook((start: number) => useState(start)[0], { initialProps: 10 })
    rerender(20)
    expect(result.current).toBe(10)
  })

  test('a hook cannot be called outside a component', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => useState(0)).toThrow('Invalid hook call')
  })
})

describe('what the concept says', () => {
  test('rerender hands over new arguments, and unmount runs the cleanup', () => {
    const log: string[] = []
    const { rerender, unmount } = renderHook((table: string) => useEffect(() => {
      log.push(`open ${table}`)
      return () => { log.push(`close ${table}`) }
    }, [table]), { initialProps: 'A' })
    rerender('B')
    unmount()
    expect(log).toEqual(['open A', 'close A', 'open B', 'close B'])
  })

  test('each renderHook has its own provider, and so its own state', () => {
    const first = renderHook(useScores, { wrapper: ScoresProvider })
    const second = renderHook(useScores, { wrapper: ScoresProvider })
    act(() => first.result.current.score('Ana', 20))
    expect(second.result.current.totalOf('Ana')).toBe(0)
  })
})
