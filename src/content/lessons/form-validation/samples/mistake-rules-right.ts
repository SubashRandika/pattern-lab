import { checkEntry, type Entry, type Errors } from './rules'

// One module of rules, which the page and the server both run. A change is made once.
export const checkOnPage = (entry: Entry): Errors => checkEntry(entry)

export const checkOnServer = (entry: Entry): Errors => checkEntry(entry)
