type Guest = { id: string; name: string }

export function GuestList({ guests }: { guests: Guest[] }) {
  return <ul>{guests.map((guest) => <li key={guest.name}>{guest.name}</li>)}</ul>
}
