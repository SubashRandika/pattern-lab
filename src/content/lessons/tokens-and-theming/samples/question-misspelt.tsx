const styles = `
:root { --notice: gold }
.notice { background: silver; background: var(--notcie) }
`

export const Page = () => (
  <>
    <style>{styles}</style>
    <p className="notice">The doors are closed.</p>
  </>
)
