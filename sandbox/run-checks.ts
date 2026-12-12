import { act, cleanup, configure, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Check, CheckResult } from '../src/lib/checks'

/** How long one check may take. A check that waits for something that never happens must not hang. */
const checkTime = 5000

/** Thrown by `expect`, so a wrong result can be told apart from an error in the learner's code. */
class NotMet extends Error {}

// Testing Library prints the whole page in its errors. Its first line says what was missing.
configure({ getElementError: (message) => new NotMet((message ?? 'Something expected was not on the page.').split('\n')[0]) })

function shown(text: string): boolean {
  let element: HTMLElement | null = screen.queryByText(text)
  if (!element) return false
  for (; element; element = element.parentElement) if (element.hidden || getComputedStyle(element).display === 'none') return false
  return true
}

const wordsOf = (error: unknown) => (error instanceof Error ? error.message : String(error))

function inTime(work: void | Promise<void>): Promise<void> {
  let timer: ReturnType<typeof setTimeout>
  const late = new Promise<void>((_, reject) => { timer = setTimeout(() => reject(new NotMet('This took too long, so it was stopped.')), checkTime) })
  return Promise.race([Promise.resolve(work), late]).finally(() => clearTimeout(timer))
}

/** Acts like a user on the learner's components, and reports what each check found. */
export async function runChecks(checks: Check[]): Promise<CheckResult[]> {
  const results: CheckResult[] = []
  for (const { name, run } of checks) {
    cleanup()
    // Lets the page say that it is still responding.
    await new Promise((resolve) => setTimeout(resolve, 0))
    try {
      await inTime(run({
        render, screen, within, shown,
        user: userEvent.setup(),
        settle: () => act(async () => { await new Promise((resolve) => setTimeout(resolve, 10)) }),
        errorFrom(ui) {
          try {
            render(ui)
            return null
          } catch (error) {
            return wordsOf(error)
          } finally {
            cleanup()
          }
        },
        expect(passed, message) {
          if (!passed) throw new NotMet(message)
        },
      }))
      results.push({ name, passed: true })
    } catch (error) {
      results.push({ name, passed: false, message: wordsOf(error), thrown: !(error instanceof NotMet) })
    }
  }
  cleanup()
  return results
}
