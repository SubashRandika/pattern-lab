// A part of eslint.config.ts
import type { Linter } from 'eslint'
import { defineConfig } from 'eslint/config'

const entry = 'Import from the index.ts or server.ts of that feature.'
const upwards = 'app may import features, and features may import shared.'
type Pattern = { group: string[]; message: string }
const only = (...patterns: Pattern[]): Linter.RulesRecord => ({
  'no-restricted-imports': ['error', { patterns }],
})

export default defineConfig([
  {
    files: ['app/**/*.{ts,tsx}'],
    rules: only({
      group: ['**/features/*/*', '!**/features/*/server'], message: entry,
    }),
  },
  {
    files: ['features/**/*.{ts,tsx}'],
    rules: only(
      { group: ['../*/*', '!../../*', '!../*/server'], message: entry },
      { group: ['**/app/**'], message: upwards },
    ),
  },
  {
    files: ['shared/**/*.{ts,tsx}'],
    rules: only({ group: ['**/features/**', '**/app/**'], message: upwards }),
  },
])
