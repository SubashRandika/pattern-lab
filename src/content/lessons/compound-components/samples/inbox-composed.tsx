import { Panel, Tab, TabList, Tabs } from './tabs'

export function Inbox() {
  return (
    <Tabs start="unread">
      <Panel id="unread">Two new messages</Panel>
      <Panel id="all">Every message</Panel>
      <div>
        <TabList>
          <Tab id="unread">● <strong>Unread</strong> (2)</Tab>
          <Tab id="all">All mail</Tab>
        </TabList>
        <a href="/settings">Settings</a>
      </div>
    </Tabs>
  )
}
