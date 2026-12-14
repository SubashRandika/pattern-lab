export type Unit = 'celsius' | 'fahrenheit'
export type City = { name: string; celsius: number; tomorrow: number }

export const cities: City[] = [
  { name: 'Oslo', celsius: 4, tomorrow: 6 },
  { name: 'Lisbon', celsius: 18, tomorrow: 21 },
]

export function format(celsius: number, unit: Unit) {
  return unit === 'celsius' ? `${celsius} °C` : `${Math.round((celsius * 9) / 5 + 32)} °F`
}
