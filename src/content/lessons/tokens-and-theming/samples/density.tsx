export const density = `
:root { --gap: 12px }
[data-density='compact'] { --gap: 2px }
.shows td { padding: var(--gap) }
`

export const ShowTable = ({ density }: { density?: 'compact' }) => (
  <table className="shows" data-density={density}>
    <tbody>
      <tr><td>18:00</td><td>First Stars</td></tr>
      <tr><td>20:00</td><td>Winter Sky</td></tr>
    </tbody>
  </table>
)
