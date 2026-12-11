import { parse, type Node } from 'acorn'
import { transform } from 'sucrase'

export type CodeError = { file: string; line: number | null; column: number | null; message: string }
export type Compiled<T> = { ok: true } & T | { ok: false; error: CodeError }

/** The sandbox defines this. It throws when one burst of code has run for too long. */
export const loopGuard = '__guard'

const loops = new Set(['WhileStatement', 'DoWhileStatement', 'ForStatement', 'ForInStatement', 'ForOfStatement'])

function visit(node: unknown, found: (node: Node & { body: Node }) => void) {
  if (typeof node !== 'object' || node === null) return
  if ('type' in node && typeof node.type === 'string' && loops.has(node.type)) found(node as Node & { body: Node })
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach((child) => visit(child, found))
    else if (typeof value === 'object' && value !== null && 'type' in value) visit(value, found)
  }
}

/** Puts a call to the guard at the start of every loop body, without adding lines. */
function guardLoops(code: string): string {
  const inserts: [at: number, text: string][] = []
  visit(parse(code, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true }), ({ body }) => {
    if (body.type === 'BlockStatement') inserts.push([body.start + 1, `${loopGuard}();`])
    else inserts.push([body.start, `{${loopGuard}();`], [body.end, '}'])
  })
  return inserts.sort((a, b) => b[0] - a[0]).reduce((out, [at, text]) => out.slice(0, at) + text + out.slice(at), code)
}

function toError(file: string, error: unknown): CodeError {
  const message = error instanceof Error ? error.message : String(error)
  const at = /\((\d+):(\d+)\)/.exec(message)
  return { file, line: at ? Number(at[1]) : null, column: at ? Number(at[2]) + 1 : null, message: message.replace(/^Error transforming [^:]+: /, '').replace(/\s*\(\d+:\d+\)$/, '') }
}

/** Turns one TypeScript or JSX file into JavaScript the sandbox can run. Line numbers stay the same. */
export function compileFile(file: string, source: string): Compiled<{ code: string }> {
  try {
    const { code } = transform(source, { transforms: ['typescript', 'jsx', 'imports'], jsxRuntime: 'automatic', production: false, filePath: file })
    return { ok: true, code: guardLoops(code) }
  } catch (error) {
    return { ok: false, error: toError(file, error) }
  }
}

export function compileProject(files: Record<string, string>): Compiled<{ files: Record<string, string> }> {
  const out: Record<string, string> = {}
  for (const [file, source] of Object.entries(files)) {
    const result = compileFile(file, source)
    if (!result.ok) return result
    out[file] = result.code
  }
  return { ok: true, files: out }
}
