import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/adoption-form'

export default function checks({ AdoptionForm }: typeof Solution): Check[] {
  function setUp(t: CheckTools) {
    const sent: object[] = []
    t.render(<AdoptionForm send={(application) => { sent.push(application) }} />)
    const heading = () => t.screen.queryAllByRole('heading').map((h) => h.textContent).join(', ') || 'no heading'
    const field = (name: string) => t.screen.queryByLabelText(name) as HTMLInputElement | null
    const need = (name: string) => {
      const found = field(name)
      t.expect(found !== null, `The page shows “${heading()}”, and has no field labelled “${name}”.`)
      return found!
    }
    const press = async (name: string) => {
      const found = t.screen.queryAllByRole('button', { name })[0]
      t.expect(found !== undefined, `The page shows “${heading()}”, and has no ${name} button.`)
      await t.user.click(found!)
    }
    const at = (title: string, why: string) => t.expect(heading() === title, `${why} The page should show “${title}”, and shows “${heading()}”.`)
    const you = async () => {
      await t.user.type(need('Your name'), 'Ana')
      await t.user.type(need('Email'), 'ana@example.com')
      await press('Next')
      at('Your home', 'Name and email are filled in, and Next was pressed.')
    }
    return { sent, heading, field, need, press, at, you }
  }

  return [
    {
      name: 'Next checks only the fields of this step',
      async run(t) {
        const { press, at, you } = setUp(t)
        await press('Next')
        at('About you', 'Next was pressed with the name empty.')
        await you()
      },
    },
    {
      name: 'Back keeps the answers',
      async run(t) {
        const { press, need, you } = setUp(t)
        await you()
        await press('Back')
        t.expect(need('Your name').value === 'Ana', `After Back, the name says “${need('Your name').value}” instead of Ana.`)
      },
    },
    {
      name: 'The fence is asked only for a house with a garden',
      async run(t) {
        const { you, field, need } = setUp(t)
        await you()
        t.expect(field('Height of the fence in cm') === null, 'Nothing is chosen yet, and the fence is asked.')
        await t.user.click(need('A house'))
        t.expect(field('Height of the fence in cm') === null, 'A house without a garden, and the fence is asked.')
        await t.user.click(need('It has a garden'))
        t.expect(field('Height of the fence in cm') !== null, 'A house with a garden, and no question about the fence.')
        await t.user.click(need('A flat'))
        t.expect(field('Height of the fence in cm') === null, 'A flat, and the fence is still asked.')
      },
    },
    {
      name: 'After a change from the check, Next goes back to the check, also when a step has gone',
      async run(t) {
        const { you, need, press, at } = setUp(t)
        await you()
        await t.user.click(need('A flat'))
        await t.user.click(need('I have other pets'))
        await press('Next')
        at('Your other pets', '“I have other pets” is ticked.')
        await press('Add a pet')
        await t.user.type(need('Name of pet 1'), 'Tiddles')
        await press('Next')
        at('Check and send', 'Every step is done.')
        await press('Change your details')
        await press('Next')
        at('Check and send', 'The details were changed from the check, and Next was pressed.')
        await press('Change your home')
        await t.user.click(need('I have other pets'))
        await press('Next')
        at('Check and send', '“I have other pets” was unticked from the check, so the pets step has gone.')
      },
    },
    {
      name: 'Enter in a field goes to the next step',
      async run(t) {
        const { need, at } = setUp(t)
        await t.user.type(need('Your name'), 'Ana')
        await t.user.type(need('Email'), 'ana@example.com{Enter}')
        at('Your home', 'Enter was pressed in the email field.')
      },
    },
    {
      name: 'The focus goes to the heading of each new step',
      async run(t) {
        const { you, press } = setUp(t)
        t.expect(document.activeElement === document.body, 'The form has just opened, and has taken the focus. Move it only when the step changes.')
        await you()
        const focused = () => document.activeElement?.textContent || document.activeElement?.tagName
        t.expect(document.activeElement?.tagName === 'H2' && focused() === 'Your home', `After Next, the focus is on “${focused()}”. Give it to the heading of the new step.`)
        await press('Back')
        t.expect(document.activeElement?.tagName === 'H2' && focused() === 'About you', `After Back, the focus is on “${focused()}”.`)
      },
    },
    {
      name: 'Only what applies is sent',
      async run(t) {
        const { you, need, press, at, sent } = setUp(t)
        await you()
        await t.user.click(need('A house'))
        await t.user.click(need('It has a garden'))
        await t.user.type(need('Height of the fence in cm'), '120')
        await t.user.click(need('A flat'))
        await press('Next')
        at('Check and send', 'A flat, with no other pets.')
        await press('Send')
        t.expect(sent.length === 1, `Send was pressed, and \`send\` was called ${sent.length} times.`)
        const application = sent[0] as Record<string, unknown>
        t.expect(application.name === 'Ana' && application.home === 'flat', `What was sent has no name Ana and home flat: ${JSON.stringify(application)}`)
        t.expect(!('fence' in application) && !('garden' in application) && !('pets' in application), `The home is a flat, so neither a garden, a fence nor pets apply. What was sent: ${JSON.stringify(application)}`)
      },
    },
  ]
}
