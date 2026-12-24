import type { Check, CheckTools } from '@/content/challenge'
import type * as Solution from './solution/machine-tag'

const words = { free: 'free', washing: 'washing', broken: 'out of order' }
const states = ['free', 'washing', 'broken'] as const

export default function checks({ MachineTag }: typeof Solution): Check[] {
  /** Renders one tag, and gives its element. */
  function show(t: CheckTools, props: Parameters<typeof MachineTag>[0]) {
    t.render(<div data-testid="place"><MachineTag {...props}>Machine 7</MachineTag></div>)
    const places = t.screen.getAllByTestId('place')
    return places[places.length - 1]!.firstElementChild ?? document.createElement('span')
  }
  const classes = (tag: Element) => [...tag.classList].join(' ') || 'nothing'
  const has = (tag: Element, name: string) => tag.classList.contains(name)

  return [
    {
      name: 'Each state has its own class',
      async run(t) {
        for (const state of states) {
          const tag = show(t, { state, size: 'medium' })
          const found = states.filter((other) => has(tag, `state-${other}`))
          t.expect(has(tag, 'tag') && found.join() === state, `With state="${state}", the classes should be tag and state-${state}. They are: ${classes(tag)}.`)
        }
      },
    },
    {
      name: 'Each state says itself in words',
      async run(t) {
        for (const state of states) {
          const { textContent } = show(t, { state, size: 'medium' })
          t.expect(textContent === `Machine 7: ${words[state]}`, `With state="${state}", the tag should read “Machine 7: ${words[state]}”. It reads “${textContent}”.`)
        }
      },
    },
    {
      name: 'Without a choice, it is free and medium',
      async run(t) {
        const tag = show(t, {})
        t.expect(has(tag, 'state-free') && has(tag, 'size-medium'), `Neither state nor size is given. The classes should be state-free and size-medium. They are: ${classes(tag)}.`)
        t.expect(!/undefined|null|false/.test(tag.outerHTML), 'A word such as “undefined” has got into the HTML.')
      },
    },
    {
      name: 'Only a small broken one stands out',
      async run(t) {
        for (const state of states) for (const size of ['medium', 'small'] as const) {
          const tag = show(t, { state, size }), wanted = state === 'broken' && size === 'small'
          t.expect(has(tag, `size-${size}`), `With size="${size}", the class size-${size} is missing.`)
          t.expect(has(tag, 'stands-out') === wanted, `A ${size} tag for “${words[state]}” should ${wanted ? '' : 'not '}have the class stands-out.`)
        }
      },
    },
    {
      name: 'The class of the page is added, and nothing is lost',
      async run(t) {
        const tag = show(t, { state: 'washing', size: 'small', className: 'first-row' })
        const missing = ['tag', 'state-washing', 'size-small', 'first-row'].filter((name) => !has(tag, name))
        t.expect(missing.length === 0, `The page gave the class first-row. Now this is missing: ${missing.join(', ')}.`)
        const plain = show(t, { state: 'washing', size: 'small' })
        t.expect(!/undefined|null|false/.test(plain.className), `The page gave no class, and the tag has: ${classes(plain)}.`)
      },
    },
    {
      name: 'The choices stay out of the HTML',
      async run(t) {
        const tag = show(t, { state: 'broken', size: 'small' })
        const left = ['state', 'size'].filter((name) => tag.hasAttribute(name))
        t.expect(left.length === 0, `The HTML has an attribute that means nothing to a browser: ${left.join(', ')}.`)
      },
    },
    {
      name: 'Everything else reaches the element',
      async run(t) {
        const tag = show(t, { state: 'free', size: 'medium', id: 'm7', title: 'By the door' })
        t.expect(tag.id === 'm7' && tag.getAttribute('title') === 'By the door', 'The page gave an id and a title, and the element does not have both.')
      },
    },
  ]
}
