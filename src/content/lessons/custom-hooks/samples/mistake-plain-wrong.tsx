type Person = { first: string; last: string }

const useFullName = (person: Person) => `${person.first} ${person.last}`

function Row({ person }: { person: Person }) {
  const name = useFullName(person)
  return <li>{name}</li>
}

export const People = ({ people }: { people: Person[] }) => <ul>{people.map((p) => <Row key={p.last} person={p} />)}</ul>
