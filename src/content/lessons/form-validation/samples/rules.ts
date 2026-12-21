// The rules of an entry, in one module that the page and the server both run.

export type Distance = 'marathon' | '10k'
export type Entry = { bibName: string; email: string; birthDate: string; distance: Distance; phone: string }
export type Field = keyof Entry
export type Errors = Partial<Record<Field, string>>

/** The fields in the order of the form, so that the first one to fix can be found. */
export const fields: Field[] = ['bibName', 'email', 'birthDate', 'distance', 'phone']

export const raceDay = '2027-04-25'
export const emptyEntry: Entry = { bibName: '', email: '', birthDate: '', distance: 'marathon', phone: '' }

/** Age in whole years on a day. Both dates are written as YYYY-MM-DD. */
export function ageOn(day: string, birthDate: string): number {
  const [y1, m1, d1] = day.split('-').map(Number) as [number, number, number]
  const [y2, m2, d2] = birthDate.split('-').map(Number) as [number, number, number]
  return y1 - y2 - (m1 < m2 || (m1 === m2 && d1 < d2) ? 1 : 0)
}

export function checkEntry(entry: Entry): Errors {
  const errors: Errors = {}
  const bibName = entry.bibName.trim()
  if (!bibName) errors.bibName = 'Enter the name for your bib.'
  else if (bibName.length > 12) errors.bibName = 'The name on a bib can have at most 12 letters.'

  if (!entry.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email.trim())) errors.email = 'Enter an email address such as name@example.com.'

  if (!entry.birthDate) errors.birthDate = 'Enter your date of birth.'
  // A rule across two fields: it belongs to the distance, which the runner can change.
  else if (entry.distance === 'marathon' && ageOn(raceDay, entry.birthDate) < 18) {
    errors.distance = 'Runners under 18 on race day can enter the 10 km, not the marathon.'
  }

  if (!entry.phone.trim()) errors.phone = 'Enter a phone number for emergencies.'
  else if (entry.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number of at least 7 digits.'
  return errors
}

/** The first field to fix, in the order of the form. */
export const firstToFix = (errors: Errors): Field | undefined => fields.find((f) => errors[f])
