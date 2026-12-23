import type { Guide } from '@/content/schema'

const server = 'Server Component'
const client = 'Client Component'

export const guide: Guide = {
  id: 'server-or-client', slug: 'server-or-client', title: 'Server or Client Components?',
  summary: 'Most pages need both. Which one a part should be depends on whether it changes while the page is open, and on what it needs to do that.',
  figure: [
    { shape: 'square', box: [8, 14, 88, 88] }, { shape: 'circle', box: [56, 62, 28, 28] },
    { shape: 'circle', box: [120, 24, 68, 68] },
  ],
  reviewed: '2026-12-23',
  cast: { frame: ['AnimalPage'], square: ['getAnimal'], circle: ['NextFeeding'], bar: ['PhotoViewer'], triangle: ['FavouriteButton'] },

  scenario: [
    { type: 'prose', text: 'A zoo has a page for each animal. It shows a long text, the feeding times, a viewer for the photos, and a button to mark the animal as a favourite. Visitors also want to see which feeding is next.' },
    { type: 'code', sample: 'animals.ts', marks: [14, 14] },
    { type: 'prose', text: 'Everything comes from one record in the zoo’s database. The record also holds notes from the vet, which are not for visitors. The page can be made on the server, in the browser, or partly in each. So ask for each part: where should it run?' },
  ],

  approaches: [
    {
      name: server, sample: 'with-server.tsx', marks: [3, 4], lesson: 'server-and-client-components',
      solves: 'It runs on the server only, so it can read the database itself. Its code stays there, and so does every field that it does not show. The browser gets a finished list.',
      limits: [
        'It does not run again in the browser. When a feeding is over, this list stays as it is.',
        'It has no state, no effects and no event handlers.',
        'It needs a framework that supports it, such as Next.js.',
      ],
    },
    {
      name: client, sample: 'with-client.tsx', marks: [6, 7], lesson: 'server-client-boundary',
      solves: 'It runs on the server for the first HTML, and then in the browser. There it can follow the clock, so it always marks the next feeding. `useZooTime` gives the time at the zoo, and empty text on the server.',
      limits: [
        'Its code is sent to every visitor, together with all that it imports.',
        'Visitors can read whatever it gets as props. Handing it the whole record would send the vet’s notes.',
        'It cannot wait for the database while it renders. Somebody has to hand it the times.',
        'Until its code runs in the browser, no feeding is marked.',
      ],
    },
  ],

  differences: [
    { about: 'What can change it', values: ['A new answer from the server', 'State, events and time, in the browser'] },
    { about: 'Where its data comes from', values: ['It reads the data itself', 'Props, or a request from the browser'] },
    { about: 'What the visitor can read', values: ['What it shows, and what it hands to client parts', 'All its props and its code'] },
    { about: 'Without JavaScript', values: ['Complete', 'What the first HTML shows, and nothing reacts'] },
    { about: 'What it may contain', values: ['Both kinds', 'Both kinds, but server parts only as `children` or another prop'] },
  ],

  decide: [
    { id: 'changes', ask: 'Does the part change while the page is open: by a click, by typing, or as time passes?', answers: [
      { text: 'Yes', to: 'piece' },
      { text: 'No, or only in ways that HTML can do, such as a link or a details element', to: 'browser' },
    ] },
    { id: 'browser', ask: 'Does it need something that only the browser has, such as local storage or the size of the window?', answers: [
      { text: 'Yes', to: 'piece' },
      { text: 'No, it only shows something', choose: server, because: 'Nothing in it needs the browser. It can read its data itself, private fields stay on the server, and its code is not sent.', approaches: [server] },
    ] },
    { id: 'piece', ask: 'How much of the part needs the browser?', answers: [
      { text: 'A piece of it, such as one line or one button', choose: 'A Server Component with a small Client Component in it', because: 'Move that piece into a file of its own with `\'use client\'`. The rest stays on the server, and hands the piece only what it needs.', approaches: [server, client] },
      { text: 'It opens, hides or moves some content, but the content itself stays the same', choose: 'A Client Component around server content', because: 'The client part keeps only what is open. The server makes the content and hands it over as `children`.', approaches: [server, client] },
      { text: 'All of it', to: 'private' },
    ] },
    { id: 'private', ask: 'Does its data come from a record with fields that the visitor may not see?', answers: [
      { text: 'Yes', choose: 'A Client Component, with fields chosen on the server', because: 'A Server Component above it reads the record, and hands over the fields by name. A field that is only hidden in the browser has been sent.', approaches: [server, client] },
      { text: 'No', choose: client, because: 'All of it reacts, and nothing in it is secret. Dividing it further would only add files.', approaches: [client] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'The page itself is a **Server Component**. `AnimalPage` calls `getAnimal`, writes the text and the list of times, and gives each client part only the fields it needs. The vet’s notes never leave the server.' },
    { type: 'code', sample: 'animal-page.tsx', marks: [15, 21] },
    { type: 'prose', text: 'Three small parts are **Client Components**. `PhotoViewer` changes with every click. `FavouriteButton` remembers the choice in the browser’s local storage. `NextFeeding` follows the clock, and it is one line below a list that never changes:' },
    { type: 'code', sample: 'next-feeding.tsx', marks: [6, 7] },
  ],
  unless: [
    'If the next feeding had to stand out inside the list, the whole list would be a Client Component. Three times and a few lines of code cost next to nothing.',
    'If the page were a tool, such as a planner where visitors drag feedings onto a map, nearly all of it would be one Client Component.',
    'If favourites belonged to an account, the server would read them, and the button would ask it to save each change.',
    'Without a framework that supports Server Components, everything is client code. Then keep private fields out of the answers that the server gives.',
  ],

  references: [
    { title: 'Next.js: Server and Client Components', url: 'https://nextjs.org/docs/app/getting-started/server-and-client-components' },
    { title: 'React: Server Components', url: 'https://react.dev/reference/rsc/server-components' },
    { title: 'React: \'use client\'', url: 'https://react.dev/reference/rsc/use-client' },
  ],
}
