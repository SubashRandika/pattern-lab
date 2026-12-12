export function Menu({ open }: { open: boolean }) {
  return open && (
    <nav>
      <a href="/settings">Settings</a>
    </nav>
  )
}
