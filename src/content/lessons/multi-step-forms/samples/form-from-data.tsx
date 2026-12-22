type Values = Record<string, string | boolean>
type Question = {
  id: string
  label: string
  kind: 'yes-no' | 'number'
  required?: boolean
  showIf?: (values: Values) => boolean
}

/** The rescue’s staff change this list. The form and what is sent both follow it. */
export const homeQuestions: Question[] = [
  { id: 'house', label: 'You live in a house', kind: 'yes-no' },
  { id: 'garden', label: 'It has a garden', kind: 'yes-no', showIf: (v) => v.house === true },
  { id: 'fence', label: 'Height of the fence in cm', kind: 'number', required: true, showIf: (v) => v.house === true && v.garden === true },
  { id: 'alone', label: 'Hours a day the dog would be alone', kind: 'number', required: true },
]

const applies = (question: Question, values: Values) => question.showIf?.(values) ?? true

export const whatApplies = (questions: Question[], values: Values) =>
  Object.fromEntries(questions.filter((q) => applies(q, values)).map((q) => [q.id, values[q.id] ?? '']))

type Props = { questions: Question[]; values: Values; set: (id: string, value: string | boolean) => void }

export function Questions({ questions, values, set }: Props) {
  return questions.filter((q) => applies(q, values)).map((q) => q.kind === 'yes-no'
    ? <label key={q.id}><input type="checkbox" checked={values[q.id] === true} onChange={(e) => set(q.id, e.target.checked)} /> {q.label}</label>
    : <label key={q.id}>{q.label} <input type="number" required={q.required} value={String(values[q.id] ?? '')} onChange={(e) => set(q.id, e.target.value)} /></label>)
}
