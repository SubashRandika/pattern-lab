import type { ReactNode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { prerender } from 'react-dom/static.edge'
import { vi } from 'vitest'

/** Makes the HTML as a server without a `window` would, at noon. */
export async function serverHtml(page: ReactNode) {
  vi.setSystemTime('2026-12-23T12:00:00Z')
  const browser = globalThis.window
  vi.stubGlobal('window', undefined)
  try {
    return await new Response((await prerender(page)).prelude).text()
  } finally {
    vi.stubGlobal('window', browser)
  }
}

/** Puts the HTML on the page and hydrates it at 18:00, as a browser does: without `act`. */
export function hydrate(html: string, page: ReactNode) {
  vi.setSystemTime('2026-12-23T18:00:00Z')
  const host = document.body.appendChild(document.createElement('div'))
  host.innerHTML = html
  const errors: string[] = []
  const root = hydrateRoot(host, page, { onRecoverableError: (error) => void errors.push(String(error)) })
  return { host, errors, end: () => { root.unmount(); host.remove() } }
}

export const later = () => new Promise((done) => setTimeout(done, 60))
