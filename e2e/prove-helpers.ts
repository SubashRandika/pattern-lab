import { readFileSync } from 'node:fs'
import { expect, type Page } from '@playwright/test'
import { lessons } from '../src/content/lessons'
import type { Challenge, Lesson, Question } from '../src/content/schema'
import { replaceCode } from './playground-helpers'

type WithChallenge = Lesson & { challenge: Challenge }

export { lessons }
/** The lessons that end in a challenge. */
export const challenges = lessons.filter((l): l is WithChallenge => l.challenge !== undefined)
export const compound = challenges.find((l) => l.id === 'compound-components')!

export const sample = (lesson: Lesson, file: string) => readFileSync(`src/content/lessons/${lesson.id}/samples/${file}`, 'utf8').replaceAll('\r\n', '\n')
export const solutionOf = (lesson: WithChallenge) => sample(lesson, lesson.challenge.solution[0]!)

const plain = (text: string) => text.replaceAll('`', '').replaceAll('**', '')

/** Picks an answer to the question on screen and checks it. */
export async function answer(page: Page, question: Question, right = true) {
  await expect(page.getByRole('heading', { level: 3, name: plain(question.prompt) })).toBeVisible()
  if (question.kind === 'boolean') await page.getByRole('radio', { name: question.answer === right ? 'True' : 'False', exact: true }).check()
  else if (question.kind === 'spot-bug') await page.getByRole('radio', { name: new RegExp(`^Line ${right ? question.line : 1}:`) }).check({ force: true })
  else await page.getByRole('radio', { name: plain(question.options.find((o) => o.correct === right)!.text), exact: true }).check()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByRole('main').getByRole('status')).toContainText(right ? 'Right' : 'Not quite')
}

export async function takeAssessment(page: Page, lesson: Lesson, wrong: string[] = []) {
  for (const [i, question] of lesson.assessment.entries()) {
    await answer(page, question, !wrong.includes(question.id))
    await page.getByRole('button', { name: i === lesson.assessment.length - 1 ? 'See your result' : 'Next question' }).click()
  }
}

export async function openChallenge(page: Page, lesson: Lesson) {
  await page.goto(`/patterns/${lesson.id}/challenge`)
  await expect(page.getByRole('button', { name: 'Check my code' })).toBeEnabled({ timeout: 15_000 })
}

export const checks = (page: Page) => page.getByRole('tabpanel', { name: 'Checks' })

export async function check(page: Page, summary: string | RegExp) {
  await page.getByRole('button', { name: 'Check my code' }).click()
  await expect(checks(page).getByRole('status')).toContainText(summary, { timeout: 30_000 })
}

export async function tryCode(page: Page, code: string, summary: string | RegExp) {
  await replaceCode(page, code)
  await check(page, summary)
}
