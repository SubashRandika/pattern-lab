import 'server-only'
import { codeToTokens, createCssVariablesTheme } from 'shiki'
import type { CodeLine } from '@/lib/code'

const theme = createCssVariablesTheme({ name: 'pattern-lab', variablePrefix: '--code-' })
const plain = 'var(--code-foreground)'

/** Runs during the build, so none of the highlighter reaches the browser. */
export async function highlight(code: string): Promise<CodeLine[]> {
  const { tokens } = await codeToTokens(code, { lang: 'tsx', theme })
  return tokens.map((line) => line.map(({ content, color }) => (color && color !== plain ? { text: content, color } : { text: content })))
}
