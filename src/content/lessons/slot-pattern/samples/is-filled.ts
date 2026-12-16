import type { ReactNode } from 'react'

/** React shows nothing for null, undefined, true and false. Everything else counts, also 0. */
export const isFilled = (slot: ReactNode) => slot != null && typeof slot !== 'boolean'
