import type { DayProps, Part } from './contract'

type Load = () => Promise<Part<DayProps>>

export async function showParts(
  page: HTMLElement, loads: Load[], day: DayProps,
) {
  await Promise.all(loads.map(async (load) => {
    const place = document.createElement('div')
    page.append(place)
    const fail = () => { place.textContent = 'Not available at the moment' }
    try {
      (await load()).mount(place, day, fail)
    } catch {
      fail()
    }
  }))
}
