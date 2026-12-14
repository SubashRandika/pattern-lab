import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/site'

export default function checks({ Site, LanguageProvider, LanguageSwitch, Article }: typeof Parts): Check[] {
  const press = ({ user, screen }: Pick<CheckTools, 'user' | 'screen'>, name: string) => user.click(screen.getByRole('button', { name }))
  type Reading = Pick<CheckTools, 'screen' | 'within'>
  const preview = ({ screen, within }: Reading) => within(screen.getByRole('complementary', { name: 'Preview' })).queryByRole('paragraph')?.textContent ?? ''
  /** The title, the article in main, and the footer. */
  const parts = ({ screen, within }: Reading) => [
    screen.queryByRole('heading', { level: 1 })?.textContent,
    within(screen.getByRole('main')).queryByRole('paragraph')?.textContent,
    screen.queryByRole('contentinfo')?.textContent,
  ]

  return [
    {
      name: 'Starts in English everywhere',
      run({ render, expect, ...tools }) {
        render(<Site />)
        expect(parts(tools).join() === 'Welcome,Fresh bread every morning.,Open every day', 'The title, the article and the footer should all start in English.')
      },
    },
    {
      name: 'Deutsch changes every part',
      async run({ render, expect, ...tools }) {
        render(<Site />)
        await press(tools, 'Deutsch')
        const seen = parts(tools)
        const missing = [['the title', 'Willkommen'], ['the article', 'Jeden Morgen frisches Brot.'], ['the footer', 'Jeden Tag geöffnet']].filter(([, text], i) => seen[i] !== text).map(([part]) => part)
        expect(missing.length === 0, `After choosing Deutsch, ${missing.join(' and ')} should be in German too.`)
      },
    },
    {
      name: 'The switch says which language is on',
      async run({ render, screen, expect, user }) {
        render(<Site />)
        const pressed = () => screen.getAllByRole('button', { pressed: true }).map((b) => b.textContent).join()
        expect(screen.queryAllByRole('button', { pressed: true }).length === 1 && pressed() === 'English', 'At the start, the English button should be pressed (aria-pressed), and only that one.')
        await press({ screen, user }, 'Deutsch')
        expect(pressed() === 'Deutsch', 'After choosing Deutsch, the Deutsch button should be the pressed one.')
      },
    },
    {
      name: 'The preview shows the other language',
      async run({ render, expect, ...tools }) {
        render(<Site />)
        expect(preview(tools) === 'Jeden Morgen frisches Brot.', `While English is chosen, the preview should show the article in German. It shows: “${preview(tools)}”.`)
        await press(tools, 'Deutsch')
        expect(preview(tools) === 'Fresh bread every morning.', `While Deutsch is chosen, the preview should show the article in English. It shows: “${preview(tools)}”.`)
      },
    },
    {
      name: 'An article without a provider is in English',
      run({ render, shown, errorFrom, expect }) {
        const error = errorFrom(<Article />)
        expect(error === null, `An Article on its own, for example in a test or an email, should be in English. It threw: ${error}`)
        render(<Article />)
        expect(shown('Fresh bread every morning.'), 'An Article without a provider should show the English text.')
      },
    },
    {
      name: 'Changing the language runs only what reads it',
      async run({ render, expect, ...tools }) {
        let runs = 0
        function Layout() {
          runs++
          return <p>The layout</p>
        }
        render(<LanguageProvider><Layout /><LanguageSwitch /></LanguageProvider>)
        await press(tools, 'Deutsch')
        expect(runs === 1, `A layout inside the provider ran ${runs} times, but it reads no language. Does the provider keep the state itself, and show its children as they are?`)
      },
    },
    {
      name: 'Every reader follows, however deep',
      async run({ render, shown, expect, ...tools }) {
        render(<LanguageProvider><div><section><Article /></section></div><LanguageSwitch /></LanguageProvider>)
        await press(tools, 'Deutsch')
        expect(shown('Jeden Morgen frisches Brot.'), 'An Article deep inside the provider should change to German.')
      },
    },
  ]
}
