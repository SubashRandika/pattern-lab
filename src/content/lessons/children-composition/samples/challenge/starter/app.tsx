import { Card } from './card'

// Once Card accepts children, put the content of each card between its tags.
export function App() {
  return (
    <>
      <Card title="Profile" fieldLabel="Your name" />
      <Card title="Plan" text="You are on the free plan." buttonText="Upgrade" onButton={() => console.log('Upgrade')} />
    </>
  )
}
