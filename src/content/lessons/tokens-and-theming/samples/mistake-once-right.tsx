const styles = `
:root { --accent: #1f5fd6 }
[data-theme='dark'] { --accent: #f2b8ae }
:root, [data-theme] { --button: var(--accent) }
.start { background: var(--button) }
.title { color: var(--accent) }
`

export const Page = () => (
  <section data-theme="dark">
    <style>{styles}</style>
    <h2 className="title">Winter Sky</h2>
    <button className="start">Start the show</button>
  </section>
)
