export type Van = { street: string; stops: number }
export type Parcel = { id: string; status: string; window: string; van: Van | null }

export const parcels: Record<string, Parcel> = {
  'PX-1042': { id: 'PX-1042', status: 'Out for delivery', window: '14:00–16:00', van: { street: 'Mill Lane', stops: 3 } },
  'PX-2210': { id: 'PX-2210', status: 'Delivered', window: 'at 09:12', van: null },
}

/** The map module. It throws when it has no van to draw. */
export function describeVan(van: Van | null) {
  if (!van) throw new Error('No position for this van')
  return `The van is on ${van.street}, ${van.stops} stops away`
}

/** The shop’s answers, as they arrive. Their type promises `items`, but one answer has none. */
const shopAnswers: Record<string, string> = { 'PX-1042': '{}', 'PX-2210': '{"items":["Packing tape","Gift wrap"]}' }
export const suggestionsFor = (id: string) => JSON.parse(shopAnswers[id]!) as { items: string[] }
