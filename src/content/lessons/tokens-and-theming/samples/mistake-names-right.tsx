const styles = `
[data-theme='light'] { --page: #ffffff;
  --action: #1f5fd6; --on-action: #ffffff }
[data-theme='dark'] { --page: #0b0d12;
  --action: #1f5fd6; --on-action: #ffffff }
.panel { background: var(--page) }
.start { background: var(--action); color: var(--on-action) }
`

export const Page = ({ theme }: { theme: string }) => (
  <section className="panel" data-theme={theme}>
    <style>{styles}</style>
    <button className="start">Start the show</button>
  </section>
)
