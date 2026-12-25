import { report } from './bins'
import { BinList } from './bin-list'
import { EntranceSign } from './entrance-sign'

export function HallPage() {
  return (
    <main>
      <EntranceSign />
      <BinList />
      <button onClick={() => report('Paper', 0)}>Empty paper</button>
    </main>
  )
}
