import { useState } from 'react'

export function Page() {
  const [menu, setMenu] = useState(true)
  const [dialog, setDialog] = useState(true)
  return (
    <main onClick={() => setMenu(false)}>
      {menu && <p>The menu is open</p>}
      {dialog && (
        <div className="overlay" onClick={() => setDialog(false)}>
          <section onClick={(event) => event.stopPropagation()}>
            <label>Title <input name="title" /></label>
          </section>
        </div>
      )}
    </main>
  )
}
