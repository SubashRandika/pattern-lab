import { checkEntry, EntryForm, type SubmitEntry } from './entry-form'

// A server that takes a second, runs the same rules, and knows that another runner has the bib name “Ada”.
const submitEntry: SubmitEntry = async (entry) => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  const errors = checkEntry(entry)
  if (entry.bibName.trim().toUpperCase() === 'ADA') errors.bibName = 'Another runner has this name on their bib. Choose another.'
  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true }
}

export function App() {
  return <EntryForm submitEntry={submitEntry} />
}
