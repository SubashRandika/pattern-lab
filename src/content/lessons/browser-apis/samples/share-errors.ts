/** What a failed request to the person means. */
export function why(error: unknown): 'cancelled' | 'refused' | 'failed' {
  if (!(error instanceof DOMException)) return 'failed'
  if (error.name === 'AbortError') return 'cancelled'
  if (error.name === 'NotAllowedError') return 'refused'
  return 'failed'
}
