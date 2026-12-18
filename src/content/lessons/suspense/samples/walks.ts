import { once } from './cache'

export type Route = { distance: string; climb: string; start: string }
export type Weather = { sky: string; wind: string }
export type Report = { id: number; by: string; text: string }

export const walkNames = ['Ben Nevis', 'Snowdon', 'Scafell Pike']

const routes: Record<string, Route> = {
  'Ben Nevis': { distance: '17 km', climb: '1,350 m', start: 'Glen Nevis' },
  'Snowdon': { distance: '14 km', climb: '1,000 m', start: 'Llanberis' },
  'Scafell Pike': { distance: '9 km', climb: '980 m', start: 'Wasdale Head' },
}
const weather: Record<string, Weather> = {
  'Ben Nevis': { sky: 'low cloud', wind: '40 km/h' },
  'Snowdon': { sky: 'sunny spells', wind: '25 km/h' },
  'Scafell Pike': { sky: 'light rain', wind: '30 km/h' },
}
const reports: Record<string, Report[]> = {
  'Ben Nevis': [{ id: 1, by: 'Ana', text: 'Clear path to the top' }, { id: 2, by: 'Tom', text: 'Snow above 1,000 m' }],
  'Snowdon': [{ id: 3, by: 'Priya', text: 'Busy at the café' }],
  'Scafell Pike': [{ id: 4, by: 'Sam', text: 'Loose stones near the top' }],
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Ask the server every time they are called. */
export const fetchRoute = (walk: string) => wait(600).then(() => routes[walk]!)
export const fetchWeather = (walk: string) => wait(900).then(() => weather[walk]!)
export const fetchReports = (walk: string) => wait(2000).then(() => reports[walk]!)

/** Keep one promise for each walk. */
export const getRoute = (walk: string) => once(`route:${walk}`, () => fetchRoute(walk))
export const getWeather = (walk: string) => once(`weather:${walk}`, () => fetchWeather(walk))
export const getReports = (walk: string) => once(`reports:${walk}`, () => fetchReports(walk))

/** Starts all three loads at once. Each part still reads its own promise. */
export function loadWalk(walk: string) {
  getRoute(walk)
  getWeather(walk)
  getReports(walk)
}
