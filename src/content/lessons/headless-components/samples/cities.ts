export type City = { name: string; country: string; code: string }

export const cities: City[] = [
  { name: 'Athens', country: 'Greece', code: 'ATH' },
  { name: 'Lisbon', country: 'Portugal', code: 'LIS' },
  { name: 'London', country: 'United Kingdom', code: 'LON' },
  { name: 'Madrid', country: 'Spain', code: 'MAD' },
  { name: 'Oslo', country: 'Norway', code: 'OSL' },
]

export const find = (text: string) => cities.filter((city) => city.name.toLowerCase().startsWith(text.trim().toLowerCase()))
