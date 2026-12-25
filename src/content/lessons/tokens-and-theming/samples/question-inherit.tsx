const styles = `
[data-theme='light'] { --page: white; --text: black }
[data-theme='dark'] { --page: black; --text: pink }
.desk { background: var(--page); color: var(--text) }
.foyer { background: var(--page) }
`

export const Page = () => (
  <div className="desk" data-theme="dark">
    <style>{styles}</style>
    <p>Winter Sky</p>
    <section className="foyer" data-theme="light">
      <p>Next show: 20:00</p>
    </section>
  </div>
)
