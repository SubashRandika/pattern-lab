/** What each question tests, by lesson id and question id. */
export type Goals = Record<string, Record<string, string>>

/** The learning objectives behind missed questions, most missed first. Naming the questions would give them away. */
export function weakAreas(missed: readonly string[], goals: Record<string, string> = {}): string[] {
  const counts = new Map<string, number>()
  for (const id of missed) {
    const goal = goals[id]
    if (goal) counts.set(goal, (counts.get(goal) ?? 0) + 1)
  }
  return [...counts].sort(([, a], [, b]) => b - a).map(([goal]) => goal)
}
