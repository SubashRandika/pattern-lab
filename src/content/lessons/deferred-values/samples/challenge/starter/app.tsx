import { createDictionary, type EntryProps, type Word } from './dictionary'

const words: Word[] = ['bake', 'band', 'bank', 'bark', 'beach', 'bear', 'bell', 'bench', 'boat', 'book', 'cake', 'camp', 'candle', 'castle', 'cave']
  .map((word) => ({ word, meaning: `the meaning of “${word}”` }))

/** Keeps the browser busy, as laying out a long entry would. */
function layOut(ms: number) {
  const end = performance.now() + ms
  while (performance.now() < end) {
    // busy
  }
}

function Entry({ entry }: EntryProps) {
  layOut(15)
  return <li>{entry.word}: {entry.meaning}</li>
}

const DictionaryPage = createDictionary(words, Entry)

export function App() {
  return <DictionaryPage />
}
