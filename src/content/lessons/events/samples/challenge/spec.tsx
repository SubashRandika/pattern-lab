import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/tag-input'

/** Shows the field in a form, and writes down everything that reaches the page. */
function photoForm({ TagInput }: typeof Parts, render: CheckTools['render']) {
  const log = { added: [] as string[], removed: [] as string[], sent: 0, clicks: 0 }
  render(
    <div onClick={() => { log.clicks++ }}>
      <form onSubmit={(event) => { event.preventDefault(); log.sent++ }}>
        <TagInput tags={['sea', 'evening']} onAdd={(tag) => { log.added.push(tag) }} onRemove={(tag) => { log.removed.push(tag) }} />
        <button>Save</button>
      </form>
    </div>,
  )
  return log
}

export default function checks(parts: typeof Parts): Check[] {
  return [
    {
      name: 'Enter adds the tag',
      async run({ render, screen, user, expect }) {
        const log = photoForm(parts, render)
        await user.type(screen.getByRole('textbox', { name: 'New tag' }), 'beach{Enter}')
        expect(log.added.join() === 'beach', `After typing “beach” and Enter, onAdd should be called once with “beach”. It was called with: ${log.added.join(', ') || 'nothing'}.`)
      },
    },
    {
      name: 'Empties the field after adding',
      async run({ render, screen, user, expect }) {
        photoForm(parts, render)
        const field = screen.getByRole('textbox', { name: 'New tag' }) as HTMLInputElement
        await user.type(field, 'beach{Enter}')
        expect(field.value === '', 'The field should be empty after Enter, ready for the next tag.')
      },
    },
    {
      name: 'Enter does not send the form',
      async run({ render, screen, user, expect }) {
        const log = photoForm(parts, render)
        await user.type(screen.getByRole('textbox', { name: 'New tag' }), 'beach{Enter}')
        expect(log.sent === 0, 'Enter sent the form around the field. That is what the browser does with Enter, unless you prevent it.')
      },
    },
    {
      name: 'Ignores Enter when there is no word',
      async run({ render, screen, user, expect }) {
        const log = photoForm(parts, render)
        await user.type(screen.getByRole('textbox', { name: 'New tag' }), '{Enter}  {Enter}')
        expect(log.added.length === 0, 'Enter in an empty field, or after spaces only, should not add a tag.')
      },
    },
    {
      name: 'A button removes its tag, and nothing else',
      async run({ render, screen, user, expect }) {
        const log = photoForm(parts, render)
        await user.click(screen.getByRole('button', { name: 'Remove sea' }))
        expect(log.removed.join() === 'sea', 'A click on “Remove sea” should call onRemove once, with “sea”.')
        expect(log.sent === 0, 'The click sent the form. In a form, a button sends it unless you give the button another type.')
      },
    },
    {
      name: 'The page still hears the click',
      async run({ render, screen, user, expect }) {
        const log = photoForm(parts, render)
        await user.click(screen.getByRole('button', { name: 'Remove sea' }))
        expect(log.clicks === 1, 'The click never reached the page around the field. Something stops it on its way up.')
      },
    },
    {
      name: 'Backspace removes the last tag, but only in an empty field',
      async run({ render, screen, user, expect }) {
        const log = photoForm(parts, render)
        const field = screen.getByRole('textbox', { name: 'New tag' })
        await user.type(field, 'ab{Backspace}')
        expect(log.removed.length === 0, 'There was text in the field, so Backspace should only delete a letter.')
        await user.type(field, '{Backspace}')
        expect(log.removed.length === 0, 'Backspace deleted the last letter. It should not remove a tag as well.')
        await user.type(field, '{Backspace}')
        expect(log.removed.join() === 'evening', 'In an empty field, Backspace should call onRemove with the last tag, “evening”.')
      },
    },
  ]
}
