type Person = { first: string; last: string }

const fullName = (person: Person) => `${person.first} ${person.last}`

export const People = ({ people }: { people: Person[] }) => <ul>{people.map((p) => <li key={p.last}>{fullName(p)}</li>)}</ul>
