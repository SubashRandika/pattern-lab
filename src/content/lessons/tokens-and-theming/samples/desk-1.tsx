export function ShowPanel() {
  return (
    <section style={{ background: '#ffffff', color: '#15181e' }}>
      <h2>Winter Sky</h2>
      <button style={{ background: '#1f5fd6', color: '#ffffff' }}>Start</button>
    </section>
  )
}

export const LampMenu = () => (
  <ul style={{ background: '#ffffff', color: '#15181e' }}><li>Aisle</li></ul>
)

export const Page = () => <><ShowPanel /><LampMenu /></>
