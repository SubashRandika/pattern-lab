import type { Entry, Errors } from './rules'

// On the page.
export function checkOnPage(entry: Entry): Errors {
  return entry.bibName.trim().length > 12 ? { bibName: 'The name on a bib can have at most 12 letters.' } : {}
}

// On the server, written again when the printer changed.
export function checkOnServer(entry: Entry): Errors {
  return entry.bibName.trim().length > 10 ? { bibName: 'Invalid entry.' } : {}
}
