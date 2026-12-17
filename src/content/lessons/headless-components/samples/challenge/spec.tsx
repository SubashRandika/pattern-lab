import type { ReactNode } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/menu'

const button = ({ screen }: CheckTools, name: string) => screen.queryByRole('button', { name })
const item = ({ screen }: CheckTools, name: string) => screen.queryByRole('menuitem', { name })
const isOpen = ({ screen }: CheckTools, name: string) => screen.queryByRole('menu', { name }) !== null

/** Opens the menu with this name, and says so when that does not work. */
async function open(tools: CheckTools, name: string) {
  tools.expect(button(tools, name) !== null, '`MenuButton` should be a button.')
  await tools.user.click(button(tools, name)!)
  tools.expect(isOpen(tools, name), 'After a click on `MenuButton`, there should be an element with the role “menu”: the `MenuList`, with the props that the page gave it.')
}

export default function checks({ Menu, MenuButton, MenuList, MenuItem }: typeof Parts): Check[] {
  const Trip = ({ name = 'Trip', children }: { name?: string; children?: ReactNode }) => (
    <Menu><MenuButton>{name}</MenuButton><MenuList aria-label={name}>{children ?? ['Change', 'Print', 'Cancel'].map((text) => <MenuItem key={text}>{text}</MenuItem>)}</MenuList></Menu>
  )
  return [
    {
      name: 'Opens and closes with the button',
      async run(tools) {
        tools.render(<Trip />)
        tools.expect(!isOpen(tools, 'Trip') && !tools.shown('Print'), 'The menu should start closed, and its items should not be on the page.')
        const expanded = () => button(tools, 'Trip')?.getAttribute('aria-expanded')
        tools.expect(expanded() === 'false', 'While the menu is closed, the button should have `aria-expanded="false"`.')
        await open(tools, 'Trip')
        tools.expect(expanded() === 'true' && item(tools, 'Print') !== null, 'While the menu is open, the button should have `aria-expanded="true"`, and each item the role “menuitem”.')
        await tools.user.click(button(tools, 'Trip')!)
        tools.expect(!isOpen(tools, 'Trip'), 'A second click on the button should close the menu.')
      },
    },
    {
      name: 'Moves through the items with the arrow keys',
      async run(tools) {
        tools.render(<Trip />)
        await open(tools, 'Trip')
        const at = (name: string) => item(tools, name) !== null && document.activeElement === item(tools, name)
        tools.expect(at('Change'), 'When the menu opens, its first item should have the focus.')
        await tools.user.keyboard('{ArrowDown}')
        tools.expect(at('Print'), 'The arrow down should move the focus to the next item.')
        await tools.user.keyboard('{ArrowUp}{ArrowUp}')
        tools.expect(at('Cancel'), 'From the first item, the arrow up should go to the last one.')
      },
    },
    {
      name: 'Closes after a choice and on Escape',
      async run(tools) {
        tools.render(<Trip />)
        const closed = () => !isOpen(tools, 'Trip')
        const back = () => document.activeElement === button(tools, 'Trip')
        await open(tools, 'Trip')
        await tools.user.keyboard('{Escape}')
        tools.expect(closed(), 'Escape should close the menu.')
        tools.expect(back(), 'After Escape, the focus should be on the button again. Otherwise the keyboard starts from the top of the page.')
        await open(tools, 'Trip')
        await tools.user.click(item(tools, 'Print')!)
        tools.expect(closed() && back(), 'After a choice, the menu should close, and the focus should go back to the button.')
      },
    },
    {
      name: 'Brings no looks and no words',
      async run(tools) {
        tools.render(<section aria-label="Test"><Menu><MenuButton aria-label="Trip" /><MenuList aria-label="Trip"><MenuItem aria-label="Print" /></MenuList></Menu></section>)
        await open(tools, 'Trip')
        const test = tools.screen.getByRole('region', { name: 'Test' })
        tools.expect(test.textContent === '', `The page has written no text, and “${test.textContent}” is there. Words and icons belong to the page.`)
        const dressed = [...test.querySelectorAll('*')].find((element) => element.hasAttribute('class') || element.hasAttribute('style'))
        tools.expect(dressed === undefined, `There is a class or a style on the ${dressed?.getAttribute('role') ?? dressed?.tagName.toLowerCase()} that the page did not give. Looks belong to the page.`)
      },
    },
    {
      name: 'Leaves room for the page',
      async run(tools) {
        const clicks: string[] = []
        tools.render(
          <Menu>
            <MenuButton className="large" onClick={() => clicks.push('button')}>Trip</MenuButton>
            <MenuList className="sheet" aria-label="Trip"><MenuItem className="row" onClick={() => clicks.push('item')}>Print</MenuItem></MenuList>
          </Menu>,
        )
        await open(tools, 'Trip')
        const has = (element: Element | null, name: string) => element?.classList.contains(name) === true
        tools.expect(has(button(tools, 'Trip'), 'large') && has(tools.screen.getByRole('menu'), 'sheet') && has(item(tools, 'Print'), 'row'), 'The classes of the page should be on the button, on the menu and on the item.')
        await tools.user.click(item(tools, 'Print')!)
        tools.expect(clicks.includes('item'), 'The `onClick` that the page gave to the item was not called.')
        tools.expect(clicks.includes('button'), 'The `onClick` that the page gave to the button was not called. The part has a handler of its own, so it has to call both.')
      },
    },
    {
      name: 'Takes the items in any arrangement',
      async run(tools) {
        const Danger = () => <div><MenuItem>Cancel</MenuItem></div>
        tools.render(<Trip><h3>Your trip</h3><MenuItem>Change</MenuItem><Danger /><hr /><MenuItem>Print</MenuItem></Trip>)
        await open(tools, 'Trip')
        tools.expect(document.activeElement === item(tools, 'Change'), 'When the menu opens, its first item should have the focus, although a heading comes before it.')
        await tools.user.keyboard('{ArrowDown}')
        tools.expect(document.activeElement === item(tools, 'Cancel'), 'An item in a component of the page was passed over. Look for items at any depth, and not only among the children.')
      },
    },
    {
      name: 'Keeps two menus apart',
      async run(tools) {
        tools.render(<><Trip name="Hotel" /><Trip name="Flight"><MenuItem>Seat</MenuItem><MenuItem>Meal</MenuItem></Trip></>)
        await open(tools, 'Hotel')
        tools.expect(!isOpen(tools, 'Flight'), 'Opening one menu should not open the other.')
        await open(tools, 'Flight')
        tools.expect(document.activeElement === item(tools, 'Seat'), 'When the second menu opens, its first item should have the focus.')
        await tools.user.keyboard('{ArrowUp}')
        tools.expect(document.activeElement === item(tools, 'Meal'), 'With two menus open, the arrow keys left their own menu. Look for items inside the list, and not in the whole page.')
      },
    },
  ]
}
