const styles = `
[data-theme='dark'] { color-scheme: dark; --page: #0b0d12; --text: #f2b8ae }
.desk { background: var(--page); color: var(--text) }
`

export const Page = () => (
  <section className="desk" data-theme="dark">
    <style>{styles}</style>
    <label>Announcement <input defaultValue="Welcome" /></label>
  </section>
)
