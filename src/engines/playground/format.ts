/** Turns values into text the way a browser console would. Runs inside the sandbox. */
export function formatValue(value: unknown, depth = 0, seen = new Set<object>()): string {
  if (typeof value === 'string') return JSON.stringify(value)
  if (typeof value === 'bigint') return `${value}n`
  if (typeof value === 'symbol') return value.toString()
  if (typeof value === 'function') return `ƒ ${value.name}()`
  if (value === null || typeof value !== 'object') return String(value)
  if (seen.has(value)) return '[Circular]'
  if (value instanceof Error) return `${value.name}: ${value.message}`
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? 'Invalid Date' : value.toISOString()
  if (typeof Element !== 'undefined' && value instanceof Element) return `<${value.tagName.toLowerCase()}>`
  if ('$$typeof' in value && 'type' in value) {
    const { type } = value as { type: unknown }
    const name = typeof type === 'string' ? type : typeof type === 'function' ? type.name || 'Anonymous' : 'Component'
    return `<${name} />`
  }
  if (depth >= 3) return Array.isArray(value) ? '[…]' : '{…}'

  seen.add(value)
  const inner = (v: unknown) => formatValue(v, depth + 1, seen)
  const list = (items: string[], total: number) => (total > items.length ? [...items, `… ${total - items.length} more`] : items).join(', ')
  let text: string
  if (Array.isArray(value)) text = `[${list(value.slice(0, 20).map(inner), value.length)}]`
  else if (value instanceof Map) text = `Map(${value.size}) {${list([...value].slice(0, 20).map(([k, v]) => `${inner(k)} => ${inner(v)}`), value.size)}}`
  else if (value instanceof Set) text = `Set(${value.size}) {${list([...value].slice(0, 20).map(inner), value.size)}}`
  else {
    const entries = Object.entries(value)
    text = `{${list(entries.slice(0, 20).map(([k, v]) => `${k}: ${inner(v)}`), entries.length)}}`
  }
  seen.delete(value)
  return text
}

/** Formats the arguments of one console call, filling in %s, %d, %i, %f, %o and %O. */
export function formatArgs(args: unknown[]): string {
  const rest = [...args]
  let first = ''
  if (typeof rest[0] === 'string') {
    first = (rest.shift() as string).replace(/%[sdifoOc]/g, (token) => {
      if (rest.length === 0) return token
      const next = rest.shift()
      if (token === '%c') return ''
      if (token === '%d' || token === '%i') return String(Math.trunc(Number(next)))
      if (token === '%f') return String(Number(next))
      return typeof next === 'string' && token === '%s' ? next : formatValue(next)
    })
  }
  const parts = rest.map((value) => (typeof value === 'string' ? value : formatValue(value)))
  return [first, ...parts].filter((part, i) => i > 0 || part !== '' || args.length === 0).join(' ')
}

/**
 * The learner's file, line and column where an error was thrown, taken from its stack.
 * `prefix` is the length of the wrapper put before the first line when the file was loaded.
 */
export function findLocation(stack: string, files: string[], prefix: number): { file: string; line: number; column: number } | null {
  for (const match of stack.matchAll(/([\w.-]+\.(?:tsx|ts|jsx|js)):(\d+):(\d+)/g)) {
    const [, file = '', line, column] = match
    if (!files.includes(file)) continue
    const lineNumber = Number(line)
    return { file, line: lineNumber, column: lineNumber === 1 ? Math.max(Number(column) - prefix, 1) : Number(column) }
  }
  return null
}
