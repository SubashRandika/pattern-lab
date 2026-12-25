const styles = `
:root { --action: #1f5fd6; --on-action: #ffffff }
.start { background: var(--action); color: var(--on-action);
  border: 2px solid transparent }
`

export const Page = () => (
  <>
    <style>{styles}</style>
    <button className="start">Start the show</button>
  </>
)
