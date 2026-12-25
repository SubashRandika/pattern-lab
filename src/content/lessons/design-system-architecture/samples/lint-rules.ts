import type { Linter } from 'eslint'

const colour = {
  selector: 'Literal[value=/(^| )#[0-9a-f]{3,8}( |$)/i]',
  message: 'Use a token, such as var(--notice-text).',
}
const dateInput = {
  selector: 'JSXAttribute[name.name="type"][value.value="date"]',
  message: 'Use DateField.',
}
const oldField = {
  group: ['**/system'], importNames: ['OldDateField'],
  message: 'Use DateField. The old one leaves in June 2027.',
}
const office = {
  group: ['**/offices/**'],
  message: 'The system does not know any office.',
}

const rules: Linter.Config[] = [
  { files: ['offices/**/*.{ts,tsx}'], rules: {
    'no-restricted-syntax': ['error', colour, dateInput],
    'no-restricted-imports': ['warn', { patterns: [oldField] }],
  } },
  { files: ['system/**/*.{ts,tsx}'], rules: {
    'no-restricted-imports': ['error', { patterns: [office] }],
  } },
]
export default rules
