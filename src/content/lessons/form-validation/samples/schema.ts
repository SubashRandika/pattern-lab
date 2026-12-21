import { z } from 'zod'
import { ageOn, type Errors, type Field, raceDay } from './rules'

// The same rules, written with Zod. Any schema library that runs in the browser and on the server will do.
export const entrySchema = z
  .object({
    bibName: z.string().trim().min(1, 'Enter the name for your bib.').max(12, 'The name on a bib can have at most 12 letters.'),
    email: z.string().trim().min(1, 'Enter your email address.').pipe(z.email('Enter an email address such as name@example.com.')),
    birthDate: z.string().min(1, 'Enter your date of birth.'),
    distance: z.enum(['marathon', '10k']),
    phone: z.string().trim().min(1, 'Enter a phone number for emergencies.')
      .refine((p) => p.replace(/\D/g, '').length >= 7, 'Enter a phone number of at least 7 digits.'),
  })
  .refine((e) => e.distance !== 'marathon' || !e.birthDate || ageOn(raceDay, e.birthDate) >= 18, {
    path: ['distance'],
    message: 'Runners under 18 on race day can enter the 10 km, not the marathon.',
  })

export type EntryFromSchema = z.infer<typeof entrySchema>

/** The first message for each field, as the page shows them. */
export function checkWithSchema(entry: unknown): Errors {
  const result = entrySchema.safeParse(entry)
  if (result.success) return {}
  const errors: Errors = {}
  for (const issue of result.error.issues) errors[issue.path[0] as Field] ??= issue.message
  return errors
}
