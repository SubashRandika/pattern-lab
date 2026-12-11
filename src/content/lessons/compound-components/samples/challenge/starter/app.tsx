import { Accordion, Content, Header, Item } from './accordion'

// The page your team wants to build.
export function App() {
  return (
    <Accordion>
      <Item id="delivery">
        <Header>Delivery <strong>Popular</strong></Header>
        <Content>Two to three days.</Content>
      </Item>
      <p>Still unsure? Call us.</p>
      <Item id="returns">
        <Header>Returns</Header>
        <Content>Free for 30 days.</Content>
      </Item>
    </Accordion>
  )
}
