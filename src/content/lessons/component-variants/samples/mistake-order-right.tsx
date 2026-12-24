const styles = `
.round { border-radius: 99px }
@layer kit { .button { border-radius: 4px } }
`

export const Page = () => (
  <>
    <style>{styles}</style>
    <button className="button round">Start</button>
  </>
)
