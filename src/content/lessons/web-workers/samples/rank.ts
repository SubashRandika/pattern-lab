/** How well `name` matches `query`: every letter of the query must appear in order. Letters side by side score more. */
export function score(name: string, query: string) {
  const text = name.toLowerCase()
  let at = -1
  let points = 0
  for (const letter of query.toLowerCase()) {
    const found = text.indexOf(letter, at + 1)
    if (found === -1) return 0
    points += found === at + 1 ? 2 : 1
    at = found
  }
  return points
}

/** The best matches first, at most `limit` of them. */
export function rank(items: readonly string[], query: string, limit = 20) {
  if (!query) return []
  return items
    .map((item) => ({ item, points: score(item, query) }))
    .filter((match) => match.points > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map((match) => match.item)
}
