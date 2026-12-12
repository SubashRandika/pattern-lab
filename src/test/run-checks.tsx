import { vi } from 'vitest'
import type { Check } from '@/content/challenge'
import { runChecks } from '../../sandbox/run-checks'

/** Runs a challenge's checks, with the same runner as the sandbox, and returns the names of the ones that fail. */
export async function failedChecks(checks: Check[]): Promise<string[]> {
  const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})
  const results = await runChecks(checks)
  quiet.mockRestore()
  return results.filter((r) => !r.passed).map((r) => r.name)
}
