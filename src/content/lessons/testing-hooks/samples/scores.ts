export type Score = { player: string; points: number }
export type Action = { type: 'scored'; player: string; points: number } | { type: 'undone' }

/** A round of 50 points or more earns 10 extra. */
export function scoresReducer(scores: Score[], action: Action): Score[] {
  switch (action.type) {
    case 'scored': {
      const bonus = action.points >= 50 ? 10 : 0
      return [...scores, { player: action.player, points: action.points + bonus }]
    }
    case 'undone':
      return scores.slice(0, -1)
  }
}

export function totalOf(scores: Score[], player: string) {
  return scores.filter((s) => s.player === player).reduce((sum, s) => sum + s.points, 0)
}
