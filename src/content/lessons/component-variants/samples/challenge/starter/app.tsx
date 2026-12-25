import { MachineTag } from './machine-tag'
import { styles } from './styles'

export function App() {
  return (
    <>
      <style>{styles}</style>
      <h1>Laundry</h1>
      <p><MachineTag>Machine 1</MachineTag></p>
      <p><MachineTag isWashing>Machine 2</MachineTag></p>
      <p>Broken since this morning: <MachineTag isWashing isBroken isSmall>Machine 3</MachineTag></p>
    </>
  )
}
