import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/slideshow'

type Extra = { region?: HTMLAttributes<HTMLElement>; prev?: ButtonHTMLAttributes<HTMLButtonElement>; next?: ButtonHTMLAttributes<HTMLButtonElement>; slide?: HTMLAttributes<HTMLElement> }
const photos = ['Kitchen', 'Garden', 'Bath', 'Hall']

export default function checks({ useSlideshow }: typeof Parts): Check[] {
  function House({ extra = {} }: { extra?: Extra }) {
    const { getRegionProps, getPrevProps, getNextProps, getSlideProps } = useSlideshow(photos.length)
    return (
      <section {...getRegionProps(extra.region)}>
        {photos.map((photo, index) => <div key={photo} {...getSlideProps(index, extra.slide)}>{photo}</div>)}
        <button {...getPrevProps(extra.prev)} />
        <button {...getNextProps(extra.next)} />
      </section>
    )
  }

  /** The slideshows on the page, in order, and what each one shows. */
  const houses = ({ screen }: Pick<CheckTools, 'screen'>) => screen.getAllByRole('region')
  const shows = ({ within }: Pick<CheckTools, 'within'>, house: HTMLElement) => within(house).queryAllByRole('group').map((slide) => `${slide.textContent} (${slide.getAttribute('aria-label')})`).join(', ') || 'no photo'
  const press = ({ user, within }: Pick<CheckTools, 'user' | 'within'>, house: HTMLElement, name: 'Previous photo' | 'Next photo') => user.click(within(house).getByRole('button', { name }))

  return [
    {
      name: 'Moves with the buttons, one photo at a time',
      async run(tools) {
        tools.render(<House />)
        const [house] = houses(tools)
        tools.expect(shows(tools, house!) === 'Kitchen (1 of 4)', `At the start, only Kitchen should be shown, as “1 of 4”. Shown: ${shows(tools, house!)}.`)
        await press(tools, house!, 'Next photo')
        tools.expect(shows(tools, house!) === 'Garden (2 of 4)', `After Next, only Garden should be shown. Shown: ${shows(tools, house!)}.`)
        await press(tools, house!, 'Previous photo')
        tools.expect(shows(tools, house!) === 'Kitchen (1 of 4)', `After Previous, Kitchen should be shown again. Shown: ${shows(tools, house!)}.`)
      },
    },
    {
      name: 'Goes round at both ends',
      async run(tools) {
        tools.render(<House />)
        const [house] = houses(tools)
        await press(tools, house!, 'Previous photo')
        tools.expect(shows(tools, house!) === 'Hall (4 of 4)', `Previous on the first photo should show the last one. Shown: ${shows(tools, house!)}.`)
        await press(tools, house!, 'Next photo')
        tools.expect(shows(tools, house!) === 'Kitchen (1 of 4)', `Next on the last photo should show the first one. Shown: ${shows(tools, house!)}.`)
      },
    },
    {
      name: 'Calls the page’s handlers as well',
      async run(tools) {
        const calls: string[] = []
        tools.render(<House extra={{ next: { onClick: () => calls.push('next') }, region: { onKeyDown: () => calls.push('key') } }} />)
        const [house] = houses(tools)
        await press(tools, house!, 'Next photo')
        tools.expect(calls.includes('next'), 'The page gave Next an `onClick`, and it was not called.')
        tools.expect(shows(tools, house!).startsWith('Garden'), 'With the page’s `onClick`, Next no longer moves. Call the page’s handler, and then your own.')
        await tools.user.keyboard('{ArrowRight}')
        tools.expect(calls.includes('key'), 'The page gave the slideshow an `onKeyDown`, and it was not called.')
        tools.expect(shows(tools, house!).startsWith('Bath'), 'With the page’s `onKeyDown`, the arrow keys no longer move. Call both.')
      },
    },
    {
      name: 'Lets the page stop a move',
      async run(tools) {
        tools.render(<House extra={{ next: { onClick: (event) => event.preventDefault() }, region: { onKeyDown: (event) => event.preventDefault() } }} />)
        const [house] = houses(tools)
        await press(tools, house!, 'Next photo')
        tools.expect(shows(tools, house!).startsWith('Kitchen'), 'The page’s `onClick` called `preventDefault`, and the slideshow moved anyway. Leave your own handler out when the page has said no.')
        await tools.user.keyboard('{ArrowRight}')
        tools.expect(shows(tools, house!).startsWith('Kitchen'), 'The page’s `onKeyDown` called `preventDefault`, and the arrow key moved anyway.')
      },
    },
    {
      name: 'Passes on the page’s other props',
      async run(tools) {
        tools.render(<House extra={{ region: { className: 'photos', 'aria-label': 'Flat in Leeds' }, next: { className: 'big', title: 'Next photo of the flat' }, slide: { className: 'photo' } }} />)
        const house = tools.screen.queryByRole('region', { name: 'Flat in Leeds' })
        tools.expect(house?.classList.contains('photos') === true, 'The page gave the slideshow a class and a name, and they are not on it. Pass on every prop that you do not need yourself.')
        const next = tools.within(house!).getByRole('button', { name: 'Next photo' })
        tools.expect(next.classList.contains('big') && next.title === 'Next photo of the flat', 'The page gave Next a class and a title, and they are not on the button.')
        tools.expect(tools.within(house!).getByRole('group').classList.contains('photo'), 'The page gave each photo a class, and it is not on them.')
      },
    },
    {
      name: 'Moves with the arrow keys, inside its own slideshow',
      async run(tools) {
        tools.render(<><House /><House /></>)
        const [first, second] = houses(tools)
        tools.within(first!).getByRole('button', { name: 'Next photo' }).focus()
        await tools.user.keyboard('{ArrowRight}')
        tools.expect(shows(tools, first!).startsWith('Garden'), 'The arrow right, pressed inside the slideshow, should show the next photo.')
        tools.expect(shows(tools, second!).startsWith('Kitchen'), 'The arrow key was pressed in the first slideshow, and the second one moved too. Listen on the slideshow, and not on the window.')
      },
    },
    {
      name: 'Points its buttons at its own photos',
      async run(tools) {
        tools.render(<><House /><House /></>)
        const [first, second] = houses(tools)
        tools.expect(first!.id !== '' && first!.id !== second!.id, `Each slideshow needs an id of its own, and they are “${first!.id}” and “${second!.id}”. Make one with \`useId\`.`)
        const controls = (house: HTMLElement) => tools.within(house).getAllByRole('button').map((button) => button.getAttribute('aria-controls'))
        tools.expect(controls(second!).every((id) => id === second!.id), 'The buttons of the second slideshow should name its own id in `aria-controls`.')
      },
    },
  ]
}
