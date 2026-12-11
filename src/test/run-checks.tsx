import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Check } from '@/content/challenge'

function shown(text: string): boolean {
  let element: HTMLElement | null = screen.queryByText(text)
  if (!element) return false
  for (; element; element = element.parentElement) if (element.hidden || getComputedStyle(element).display === 'none') return false
  return true
}

/** Runs a challenge's checks and returns the names of the ones that fail. */
export async function failedChecks(checks: Check[]): Promise<string[]> {
  const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})
  const failed: string[] = []
  for (const check of checks) {
    cleanup()
    try {
      await check.run({
        render, screen, within, shown,
        user: userEvent.setup(),
        settle: () => act(async () => { await new Promise((resolve) => setTimeout(resolve, 10)) }),
        errorFrom(ui) {
          try {
            render(ui)
            return null
          } catch (error) {
            return error instanceof Error ? error.message : String(error)
          } finally {
            cleanup()
          }
        },
        expect(passed, message) {
          if (!passed) throw new Error(message)
        },
      })
    } catch {
      failed.push(check.name)
    }
  }
  cleanup()
  quiet.mockRestore()
  return failed
}
