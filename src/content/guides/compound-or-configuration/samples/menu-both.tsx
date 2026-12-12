import { Menu, MenuButton, MenuItem, MenuList } from './menu-compound'

type Action = { label: string; onSelect: () => void }

export function ActionMenu({ label, actions }: { label: string; actions: Action[] }) {
  return (
    <Menu>
      <MenuButton>{label}</MenuButton>
      <MenuList>
        {actions.map((action) => <MenuItem key={action.label} onSelect={action.onSelect}>{action.label}</MenuItem>)}
      </MenuList>
    </Menu>
  )
}

export function FileMenu({ onCopy, onDelete }: { onCopy: () => void; onDelete: () => void }) {
  return <ActionMenu label="File" actions={[{ label: 'Copy', onSelect: onCopy }, { label: 'Delete', onSelect: onDelete }]} />
}
