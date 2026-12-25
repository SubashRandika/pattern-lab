const styles = `
[data-theme='light'] { --white: #ffffff; --blue: #1f5fd6 }
[data-theme='dark'] { --white: #0b0d12; --blue: #1f5fd6 }
.panel { background: var(--white) }
.start { background: var(--blue); color: var(--white) }
`

export const Page = ({ theme }: { theme: string }) => (
  <section className="panel" data-theme={theme}>
    <style>{styles}</style>
    <button className="start">Start the show</button>
  </section>
)
