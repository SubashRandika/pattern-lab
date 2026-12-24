const styles = `
.calm { color: blue }
.loud { color: red }
`

export const Page = () => (
  <>
    <style>{styles}</style>
    <p className="calm loud">Machine 1</p>
    <p className="loud calm">Machine 2</p>
  </>
)
