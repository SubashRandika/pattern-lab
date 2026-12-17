import { OldMenu } from './old-menu'

// The phone version needs large items with a heading between them.
// Use Menu, MenuButton, MenuList and MenuItem here once they work.
export function App() {
  return (
    <>
      <h2>Lisbon, 3 to 7 May</h2>
      <OldMenu
        items={[
          { label: 'Change the dates', icon: '📅', onChoose: () => console.log('Change') },
          { label: 'Print', icon: '🖨', onChoose: () => console.log('Print') },
          { label: 'Cancel the trip', icon: '✕', onChoose: () => console.log('Cancel') },
        ]}
      />
    </>
  )
}
