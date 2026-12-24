import { CounterPage } from './counter-page'
import { counterScale } from './counter-scale'
import { practiceScale } from './practice-scale'

export function App() {
  return (
    <>
      <CounterPage />
      <hr />
      <button onClick={() => counterScale.put(250)}>
        Put 250 g on the real scale
      </button>
      <button onClick={() => practiceScale.put(400)}>
        Pretend that 400 g are on it
      </button>
    </>
  )
}
