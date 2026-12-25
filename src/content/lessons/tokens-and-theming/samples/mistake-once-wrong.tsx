const styles = `
:root { --accent: #1f5fd6; --button: var(--accent) }
[data-theme='dark'] { --accent: #f2b8ae }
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
