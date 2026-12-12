let count = 1

export function Tickets() {
  const add = () => { count = count + 1 }

  return <button onClick={add}>Tickets: {count}</button>
}
