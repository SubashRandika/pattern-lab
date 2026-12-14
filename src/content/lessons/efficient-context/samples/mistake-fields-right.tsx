import { useState } from 'react'

export function ProfileForm() {
  const [profile, setProfile] = useState({ name: '', email: '' })
  return (
    <form>
      <label>Name <input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></label>
      <label>Email <input value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} /></label>
    </form>
  )
}
