import { createContext, useContext, useState, type ReactNode } from 'react'

export function ProjectMenu({ onArchive }: { onArchive: () => void }) {
  return (
    <Menu>
      <MenuButton>Project</MenuButton>
      <MenuList>
        <li><a href="/site">Open the website</a></li>
        <li><hr /></li>
        <MenuItem onSelect={onArchive}>Archive <small>You can undo this</small></MenuItem>
      </MenuList>
    </Menu>
  )
}

type MenuState = { open: boolean; setOpen: (open: boolean) => void }
const MenuContext = createContext<MenuState | null>(null)

function useMenu() {
  const menu = useContext(MenuContext)
  if (!menu) throw new Error('MenuButton, MenuList and MenuItem must be inside Menu')
  return menu
}

export function Menu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return <MenuContext value={{ open, setOpen }}><div>{children}</div></MenuContext>
}

export function MenuButton({ children }: { children: ReactNode }) {
  const { open, setOpen } = useMenu()
  return <button aria-expanded={open} onClick={() => setOpen(!open)}>{children}</button>
}

export function MenuList({ children }: { children: ReactNode }) {
  return useMenu().open ? <ul>{children}</ul> : null
}

export function MenuItem({ onSelect, children }: { onSelect: () => void; children: ReactNode }) {
  const { setOpen } = useMenu()
  return <li><button onClick={() => { onSelect(); setOpen(false) }}>{children}</button></li>
}
