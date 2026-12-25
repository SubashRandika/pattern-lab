export const houses = `
:root { --action: #1f5fd6; --corner: 4px }
[data-house='harbour'] { --action: #0a6b4d; --corner: 20px }
.action { background: var(--action); color: #ffffff;
  border-radius: var(--corner) }
`

export const TicketDesk = ({ house }: { house: string }) => (
  <section data-house={house}>
    <button className="action">Buy a ticket</button>
  </section>
)
