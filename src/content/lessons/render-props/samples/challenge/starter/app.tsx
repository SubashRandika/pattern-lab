import { useState } from 'react'
import { DataList } from './data-list'

const loadTasks = async () => ['Write the report', 'Book the room']

export function App() {
  const [dark, setDark] = useState(false)
  return (
    <div className={dark ? 'dark' : 'light'}>
      <button onClick={() => setDark(!dark)}>Change theme</button>
      <DataList load={loadTasks}>
        {(tasks) => tasks.map((task) => <label key={task}>{task} <input placeholder="Add a note" /></label>)}
      </DataList>
    </div>
  )
}
