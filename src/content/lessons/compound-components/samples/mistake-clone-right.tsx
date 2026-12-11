import { Tab, TabList, Tabs } from './tabs'

function PaidTab() {
  return <Tab id="reports">Reports</Tab> // reads the context, so it works
}

export function Plans() {
  return (
    <Tabs start="home">
      <TabList>
        <Tab id="home">Home</Tab>
        <PaidTab />
      </TabList>
    </Tabs>
  )
}
