export type Word = { word: string; meaning: string }

export const words: Word[] = [
  { word: 'bake', meaning: 'to cook in an oven' }, { word: 'balance', meaning: 'a steady position' },
  { word: 'band', meaning: 'a group of musicians' }, { word: 'bank', meaning: 'the side of a river' },
  { word: 'bark', meaning: 'the skin of a tree' }, { word: 'beach', meaning: 'sand by the sea' },
  { word: 'bear', meaning: 'a large animal' }, { word: 'beat', meaning: 'to win against' },
  { word: 'bell', meaning: 'it rings' }, { word: 'bench', meaning: 'a long seat' },
  { word: 'berry', meaning: 'a small fruit' }, { word: 'bird', meaning: 'it flies' },
  { word: 'boat', meaning: 'it floats' }, { word: 'book', meaning: 'pages to read' },
  { word: 'bridge', meaning: 'a way across' }, { word: 'cake', meaning: 'a sweet baked food' },
  { word: 'camp', meaning: 'tents for the night' }, { word: 'candle', meaning: 'wax that gives light' },
  { word: 'castle', meaning: 'a large old fort' }, { word: 'cave', meaning: 'a hole in a hill' },
  { word: 'dance', meaning: 'to move to music' }, { word: 'deer', meaning: 'an animal with antlers' },
  { word: 'door', meaning: 'a way in' }, { word: 'drum', meaning: 'you beat it' },
]

/** Words that start with the query. Nothing for an empty query. */
export const entriesFor = (list: Word[], query: string) => (query ? list.filter((w) => w.word.startsWith(query.toLowerCase())) : [])

/** Stands for the work of laying out a real entry, with its pronunciation and examples. Here, 8 ms each. */
export function layOutSlowly(ms = 8) {
  const end = performance.now() + ms
  while (performance.now() < end) {
    // The browser can do nothing else meanwhile.
  }
}
