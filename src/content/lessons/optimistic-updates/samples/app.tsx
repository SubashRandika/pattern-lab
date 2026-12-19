import { ChoreList } from './chores'
import { flatmateAdds } from './flat'

export function App() {
  return (
    <>
      <ChoreList />
      <aside aria-label="Kofi’s phone">
        <button onClick={() => flatmateAdds('Kofi', 'Descale the kettle')}>Kofi adds “Descale the kettle”</button>
      </aside>
    </>
  )
}
