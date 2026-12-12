type User = { name: string } | null

export function Welcome({ user }: { user: User }) {
  return user && <p>Hello, {user.name}</p>
}
