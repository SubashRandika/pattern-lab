import type { ReactNode } from 'react'
import type { screen, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'

/** What a challenge check may use. The same checks run in our tests and, from Phase 7, in the learner's sandbox. */
export type CheckTools = {
  render: (ui: ReactNode) => void
  screen: typeof screen
  within: typeof within
  user: UserEvent
  /** Waits for promises and effects to finish. */
  settle: () => Promise<void>
  /** Whether this text is on the page and not hidden. */
  shown: (text: string) => boolean
  /** The message of the error thrown while rendering, or null when there is none. */
  errorFrom: (ui: ReactNode) => string | null
  /** Fails the check. The message is shown to the learner, so it should say what was expected. */
  expect: (passed: boolean, message: string) => void
}

/** One thing the learner's code must do. The name is shown to the learner. */
export type Check = { name: string; run: (tools: CheckTools) => void | Promise<void> }
