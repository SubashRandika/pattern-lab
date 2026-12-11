/** Source code, ready to show: lines of coloured pieces. A colour is a CSS variable. */
export type CodeLine = { text: string; color?: string }[]
export type LineRange = readonly [from: number, to: number]

export const plainLines = (code: string): CodeLine[] => code.split('\n').map((text) => (text ? [{ text }] : []))
