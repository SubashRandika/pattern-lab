import { declaredName, textOf, type CodeLine } from '@/lib/code'
import { shapeOf, type Cast } from '@/lib/shapes'

const identifier = /^[A-Za-z_$][\w$]*$/
const notCode = /token-(string|comment)/

/** Marks the names of a lesson's parts in its code. Names inside strings, comments and longer words are left alone. */
export function annotate(lines: CodeLine[], cast: Cast): CodeLine[] {
  const names = Object.values(cast).flat().filter((name) => identifier.test(name)).sort((a, b) => b.length - a.length)
  if (names.length === 0) return lines
  const pattern = new RegExp(`(?<![\\w$])(${names.map((n) => n.replaceAll('$', '\\$')).join('|')})(?![\\w$])`)
  return lines.map((line) => {
    const declared = declaredName(textOf(line))
    let found = false
    return line.flatMap((piece) => {
      if (piece.color && notCode.test(piece.color)) return [piece]
      // With one group, split puts each name at an odd position.
      return piece.text.split(pattern).flatMap((text, i) => {
        if (text === '') return []
        if (i % 2 === 0) return [{ ...piece, text }]
        const declares = !found && text === declared
        found ||= declares
        return [{ ...piece, text, shape: shapeOf(cast, text), ...(declares && { declares: true as const }) }]
      })
    })
  })
}
