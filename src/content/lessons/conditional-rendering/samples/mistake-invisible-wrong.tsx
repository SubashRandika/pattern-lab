export function Menu({ open }: { open: boolean }) {
  return (
    <nav style={{ opacity: open ? 1 : 0 }}>
      <a href="/settings">Settings</a>
    </nav>
  )
}
