import { Tab, TabList } from './clone-element'

function PaidTab() {
  return <Tab id="reports">Reports</Tab> // clicking it does nothing
}

export function Plans() {
  return (
    <TabList start="home">
      <Tab id="home">Home</Tab>
      <PaidTab />
    </TabList>
  )
}
