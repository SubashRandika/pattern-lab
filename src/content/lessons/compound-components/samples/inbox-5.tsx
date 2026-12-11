import { Tabs } from './naive-tabs'

export function Inbox() {
  return (
    <Tabs
      items={[
        { id: 'unread', label: 'Unread', content: 'Two new messages' },
        { id: 'all', label: 'All mail', content: 'Every message' },
      ]}
      badges={{ unread: 2 }}
      icons={{ unread: '●' }}
      tabsBelow
      renderLabel={(item) => <strong>{item.label}</strong>}
      // A settings link beside the tabs? There is no prop for that.
    />
  )
}
