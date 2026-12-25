export function ShowPanel({ dark }: { dark: boolean }) {
  const panel = dark
    ? { background: '#0b0d12', color: '#f2b8ae' }
    : { background: '#ffffff', color: '#15181e' }
  return (
    <section style={panel}>
      <h2>Winter Sky</h2>
      <button style={{ background: '#1f5fd6', color: '#ffffff' }}>Start</button>
    </section>
  )
}

export const LampMenu = () => (
  <ul style={{ background: '#ffffff', color: '#15181e' }}><li>Aisle</li></ul>
)

export const Page = () => <><ShowPanel dark /><LampMenu /></>
