import { createContext, useContext, useReducer, type ReactNode } from 'react'
import { scoresReducer, totalOf } from './scores'

type Scores = {
  totalOf(player: string): number
  score(player: string, points: number): void
  undo(): void
  canUndo: boolean
}

export const ScoresContext = createContext<Scores | null>(null)

export function ScoresProvider({ children }: { children: ReactNode }) {
  const [scores, dispatch] = useReducer(scoresReducer, [])
  const value: Scores = {
    totalOf: (player) => totalOf(scores, player),
    score: (player, points) => dispatch({ type: 'scored', player, points }),
    undo: () => dispatch({ type: 'undone' }),
    canUndo: scores.length > 0,
  }
  return <ScoresContext value={value}>{children}</ScoresContext>
}

export function useScores() {
  const scores = useContext(ScoresContext)
  if (!scores) throw new Error('useScores needs a ScoresProvider')
  return scores
}
