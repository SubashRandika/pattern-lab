export function List({ chosen, onChoose }: { chosen: string; onChoose: (name: string) => void }) {
  return ['Soup', 'Bread'].map((name) => (
    <button key={name} style={{ fontWeight: name === chosen ? 700 : 400 }} onClick={() => onChoose(name)}>{name}</button>
  ))
}
