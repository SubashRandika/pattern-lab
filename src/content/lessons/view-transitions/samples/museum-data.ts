export type Kind = 'Ceramics' | 'Clocks' | 'Textiles'

export type MuseumObject = {
  id: number
  title: string
  kind: Kind
  made: string
  colour: string
}

export const objects: MuseumObject[] = [
  { id: 1, title: 'Blue jug', kind: 'Ceramics', made: 'Delft, about 1690', colour: '#3d6fb4' },
  { id: 2, title: 'Tea bowl', kind: 'Ceramics', made: 'Kyoto, about 1600', colour: '#7a4b2a' },
  { id: 3, title: 'Carriage clock', kind: 'Clocks', made: 'Paris, about 1820', colour: '#c9a227' },
  { id: 4, title: 'Longcase clock', kind: 'Clocks', made: 'London, about 1700', colour: '#5b3a1e' },
  { id: 5, title: 'Paisley shawl', kind: 'Textiles', made: 'Paisley, about 1850', colour: '#a33b4b' },
  { id: 6, title: 'Patchwork quilt', kind: 'Textiles', made: 'Durham, about 1880', colour: '#4f7d5c' },
]

/** The object before or after this one, going round at the ends. */
export function neighbour(id: number, step: 1 | -1): number {
  const at = objects.findIndex((o) => o.id === id)
  return objects[(at + step + objects.length) % objects.length]?.id ?? id
}
