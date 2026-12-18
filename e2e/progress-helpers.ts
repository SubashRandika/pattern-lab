import { expect, type Page } from '@playwright/test'
import { sections } from '../src/lib/sections'

type Event = { daysAgo: number; lessonId: string; type: string; [detail: string]: unknown }

let n = 0
function record({ daysAgo, ...details }: Event) {
  const time = new Date()
  time.setDate(time.getDate() - daysAgo)
  const pad = (value: number) => String(value).padStart(2, '0')
  return { ...details, id: `seed-${n++}`, v: 1, at: time.toISOString(), localDay: `${time.getFullYear()}-${pad(time.getMonth() + 1)}-${pad(time.getDate())}` }
}

/** The text of a progress file in which these things happened. */
export const progressFile = (events: Event[], change: object = {}) => JSON.stringify({ app: 'patternlab', format: 1, evidence: events.map(record), ...change })

export const learned = (lessonId: string, daysAgo: number): Event[] => sections.slice(0, 7).map(({ id }) => ({ daysAgo, lessonId, type: 'section-completed', section: id }))
export const scored = (lessonId: string, daysAgo: number, score: number, wrong: string[] = []): Event => ({ daysAgo, lessonId, type: 'assessment-submitted', score, wrong })
export const ran = (lessonId: string, daysAgo: number, passed: number, assisted = false): Event => ({ daysAgo, lessonId, type: 'challenge-run', passed, total: 7, assisted })

export const saved = (page: Page) => page.getByRole('main').getByRole('status')

export async function chooseFile(page: Page, text: string) {
  await page.getByLabel('Progress file').setInputFiles({ name: 'progress.json', mimeType: 'application/json', buffer: Buffer.from(text) })
}

/** Gives the learner this history, through the app's own import. */
export async function importProgress(page: Page, events: Event[]) {
  await page.goto('/settings')
  await expect(page.getByRole('button', { name: 'Import progress' })).toBeEnabled()
  await chooseFile(page, progressFile(events))
  await expect(saved(page)).toContainText('Imported')
}

export const lessonIn = (page: Page, title: string) => page.getByRole('main').locator('div').filter({ has: page.getByRole('list', { name: `${title} levels`, exact: true }) }).last().locator('..')
export const levelIn = (page: Page, title: string) => page.getByRole('list', { name: `${title} levels`, exact: true }).locator('[aria-current=step]')
