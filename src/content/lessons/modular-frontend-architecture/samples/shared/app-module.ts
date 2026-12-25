import type { ComponentType } from 'react'

/** What the app knows about a module, and nothing more. */
export type AppModule = {
  path: string
  label: string
  Page: ComponentType
}
