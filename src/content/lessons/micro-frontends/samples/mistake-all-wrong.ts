import type { DayProps, Part } from './contract'

type Load = () => Promise<Part<DayProps>>

export async function showParts(
  page: HTMLElement, loads: Load[], day: DayProps,
) {
  const parts = await Promise.all(loads.map((load) => load()))
  for (const part of parts) {
    const place = document.createElement('div')
    page.append(place)
    part.mount(place, day, console.error)
  }
}
