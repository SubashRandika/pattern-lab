import { SlowChart } from './slow-chart'

export function Page() {
  const show = (text: string) => {
    document.getElementById('looking-for')!.textContent = `Looking for: ${text}`
  }
  return (
    <>
      <input aria-label="Search" onChange={(event) => show(event.target.value)} />
      <p id="looking-for">Looking for: </p>
      <SlowChart />
    </>
  )
}
