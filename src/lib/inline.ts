export type InlinePart = { kind: 'text' | 'code' | 'strong'; text: string }

/** Lesson text may contain `code` and **strong** words, and nothing else. */
export function parseInline(source: string): InlinePart[] {
  const parts: InlinePart[] = []
  let from = 0
  for (const match of source.matchAll(/`([^`]+)`|\*\*(.+?)\*\*/g)) {
    if (match.index > from) parts.push({ kind: 'text', text: source.slice(from, match.index) })
    parts.push(match[1] !== undefined ? { kind: 'code', text: match[1] } : { kind: 'strong', text: match[2]! })
    from = match.index + match[0].length
  }
  if (from < source.length) parts.push({ kind: 'text', text: source.slice(from) })
  return parts
}
