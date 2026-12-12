export function Tickets() {
  let count = 1

  const add = () => {
    count = count + 1
    console.log(count)
  }

  return <button onClick={add}>Tickets: {count}</button>
}
