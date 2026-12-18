import type { ErrorInfo } from 'react'

/** Errors sent so far. A real app sends them to an error service instead. */
export const reported: { message: string; where: string }[] = []

export function report(error: Error, info?: ErrorInfo) {
  reported.push({ message: error.message, where: info?.componentStack ?? '' })
  console.info(`Reported: ${error.message}`)
}
