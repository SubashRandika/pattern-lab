'use client'
import { lazy, Suspense, type ComponentType } from 'react'
import { Cabin } from './cabin'
import type { DayProps } from './contract'

const url = 'https://restaurant.example/tables.js'

// Built and released by the restaurant, with everything that it needs
const Tables = lazy<ComponentType<DayProps>>(async () => {
  const { Tables } = await import(/* webpackIgnore: true */ url)
  return { default: Tables }
})

export function VoyagePage(day: DayProps) {
  return (
    <main>
      <h1>Your day at sea</h1>
      <Cabin guest={day.guest} />
      <Suspense fallback={<p>One moment</p>}>
        <Tables {...day} />
      </Suspense>
    </main>
  )
}
