'use client'

import type { ReactNode } from 'react'

export function ShowWhen({ when, children }: { when: boolean; children: ReactNode }) {
  return when ? children : null
}
