type User = { id: number; name: string }

export function EditUser({ user }: { user: User }) {
  return <label>Name <input name="name" defaultValue={user.name} /></label>
}
