import type { Shape } from './shapes'

/** Part of a line. A colour is a CSS variable. `shape` is set on the name of a lesson's part, and `declares` where that part is defined. */
export type CodePiece = { text: string; color?: string; shape?: Shape; declares?: true }
/** Source code, ready to show: lines of coloured pieces. */
export type CodeLine = CodePiece[]
export type LineRange = readonly [from: number, to: number]

export const plainLines = (code: string): CodeLine[] => code.split('\n').map((text) => (text ? [{ text }] : []))
export const textOf = (line: CodeLine): string => line.map((piece) => piece.text).join('')

const declaration = /^(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function|const|let|type|interface|class)\s+([\w$]+)/

/** The name a line declares at the top level of a file. */
export const declaredName = (line: string): string | undefined => declaration.exec(line)?.[1]

/** The top-level function, component or type that a line (counted from 1) belongs to. */
export function enclosing(code: CodeLine[], line: number): { name: string; shape?: Shape } | undefined {
  for (let i = Math.min(line, code.length) - 1; i >= 0; i--) {
    const name = declaredName(textOf(code[i]!))
    if (name) return { name, shape: code[i]!.find((p) => p.declares)?.shape }
    // A closed block above means the line stands on its own.
    if (i < line - 1 && /^[})]/.test(textOf(code[i]!))) return undefined
  }
  return undefined
}
