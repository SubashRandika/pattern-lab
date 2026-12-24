import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'layers-and-data-access',
  cast: { square: ['items.ts'], ring: ['Item'], circle: ['FoundList'], triangle: ['keptUntil'] },

  recap: {
    idea: 'Let one file know the server: its addresses, its names and what its answers mean. The rest of the app uses words of its own.',
    sample: 'data/recap.tsx',
    use: ['Several components need the same data', 'The server names or shapes things differently from what the app needs'],
    avoid: ['A layer would only pass calls on, without deciding anything'],
    remember: [
      'Turn each answer into a type of the app, in one function.',
      'Return what the caller must handle. Throw the rest.',
      'Never turn a failure into an empty list.',
      'Write a rule as a plain function, without React or a server.',
      'The data layer says what happened. The component finds the words.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A lost property office keeps umbrellas, scarves and single gloves until somebody asks for them. Its app has nine components that call `fetch`: the list, the search, the labels for the shelves, and more. Each of them knows the server.' },
    { type: 'evolution', steps: [
      { label: '1. One name changes', note: 'The server renames `found_at` to `found_on`. Four of the nine components show a date, and now all four say **“Invalid Date”**. Nothing else reports it: `ServerItem` is only what somebody once wrote down about the server, so TypeScript is content.', sample: 'components/found-list-1.tsx', marks: [19, 19] },
      { label: '2. One answer is forgotten', note: 'Two people can claim the same scarf, and the server answers the second one with 409. This button knows that. Then the server breaks down and answers 500, and the button says **“It is yours.”** Every component that asks has to know every answer.', sample: 'components/claim-button-1.tsx', marks: [12, 13] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**One change on the server is many changes in the app.** You have to find them all, and you notice a missing one only on the screen.',
      '**The names of the server spread.** `state === \'S\'` means “still on the shelf”. Everybody who reads a component has to know it.',
      '**Rules hide in components.** How long is a scarf kept? The answer is in the list, and again in the label, and they may differ.',
    ] },
    { type: 'prose', text: 'A list of lost things needs a name and a date. Why should it know what the server calls them?' },
  ],

  concept: [
    { type: 'prose', text: 'Divide the code by **what it has to know**. Each part is called a layer. The app of the lost property office has three:' },
    { type: 'table', head: ['Layer', 'What it knows', 'What it does not know'], rows: [
      ['Components, such as `FoundList`', 'What is on the screen, and in which words', 'Addresses, and the names the server uses'],
      ['Rules, such as `keptUntil`', 'What the office has decided', 'React, and the server'],
      ['Data, such as `items.ts`', 'Addresses, names and answers of the server', 'Who asks, and how it is shown'],
    ] },
    { type: 'heading', text: 'The app has its own words' },
    { type: 'prose', text: 'The app says what it needs in a type of its own, `Item`: a name, a real `Date`, and whether somebody has claimed it. In `items.ts`, one small function translates:' },
    { type: 'code', sample: 'data/items.ts', marks: [13, 20] },
    { type: 'prose', text: 'After the rename, you change `found_at` in this file: in the type of the server, and in `toItem`. No component changes. The rename still arrives without a warning, because the type is only a belief about the server. But now there is **one place to repair, and one place where a check of the answer would go**.' },
    { type: 'heading', text: 'What an answer means' },
    { type: 'prose', text: 'A number such as 409 is part of the server’s language too. Translate it, and separate two cases:' },
    { type: 'list', items: [
      '**The caller has to handle it: return it.** Somebody else was faster. That is a normal day in the office, so `claimItem` returns `\'too-late\'`, and TypeScript shows the caller that this can happen.',
      '**Something is broken: throw an error.** The server is down, and no caller can do much about it. Then an error boundary, or one `catch`, handles it.',
    ] },
    { type: 'heading', text: 'A rule is a plain function' },
    { type: 'prose', text: 'The office keeps everything for 90 days. That is not about a screen, nor about a server, so `keptUntil` takes an `Item` and gives a date. The list, the label and a reminder by e-mail can all use it, and a test needs one line.' },
    { type: 'heading', text: 'Which way imports point' },
    { type: 'prose', text: 'Components import data and rules. Data may import the types of the rules. **The rules import neither.** So `Item` belongs to the rules: the app decides what an item is, and `items.ts` has to deliver it. ESLint can watch over a part of this: `no-restricted-globals` reports each `fetch` in the folder `components`.' },
    { type: 'heading', text: 'On the server and in the browser' },
    { type: 'list', items: [
      '**In a Server Component**, `getItems` could ask the database instead. `FoundList` would not notice.',
      '**With TanStack Query**, `getItems` is the `queryFn`. The library decides when to ask, and `items.ts` still knows how.',
      '**It protects nothing by itself.** A data layer in the browser hides names from the components, not from visitors. What a person may see is decided on the server.',
    ] },
    { type: 'heading', text: 'When a layer should go' },
    { type: 'prose', text: 'A layer earns its place when it decides something: a name, a meaning, a rule. If each of its functions only calls the next one, it is a passage. Take it out. Start with the data file, and add the others when there is something to put in them.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**One more file to open** between the screen and the server.',
      '**A new field is written three times**: in the type of the server, in the translation and in the type of the app.',
      '**It can be too much.** For one page and a server that already uses your words, a function with `fetch` in it is enough.',
    ] },
    { type: 'callout', title: 'Pattern or framework?', text: 'This is an **architecture approach**, much older than React. React has no rules about it. The names of the folders, `components`, `rules` and `data`, are an agreement of the team. Others call the last one `api` or `services`.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Feature-Based Architecture** sorts files by subject. Each feature can have these layers inside.',
      '**Fetching Data** is about where and when to ask.',
      '**The Server-Client Boundary** explains what may reach the browser.',
      '**Testing Strategy** checks the answers of the real server, so that a rename is noticed.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The rule', sample: 'rules/item.ts',
      notes: [
        { lines: [2, 7], text: 'What the app calls a lost thing. `foundAt` is a `Date`, and `claimed` is yes or no.' },
        { lines: [11, 15], text: 'It imports nothing. When the office decides on 60 days, one number changes.' },
      ],
    },
    {
      stage: 'improved', title: 'The data', sample: 'data/items.ts',
      notes: [
        { lines: [6, 11], text: 'What the server sends. The type is not exported, so no component can use these names.' },
        { lines: [13, 20], text: 'The translation, in one place. Here `C` becomes `claimed`.' },
        { lines: [24, 24], text: '`fetch` does not fail when the server answers 500. So look at `ok`, and throw.' },
        { lines: [31, 33], text: 'Two results that a caller has to handle, and an error for everything else.' },
      ],
    },
    {
      stage: 'recommended', title: 'Words for a result', sample: 'components/claim-button.tsx',
      notes: [
        { lines: [6, 10], text: 'The words are here, next to the button. The data layer only said what happened.' },
        { lines: [14, 18], text: 'A failure stays with the button, so the rest of the page remains. Without this `catch`, the nearest error boundary would show.' },
        { lines: [24, 24], text: 'If `claimItem` gets a third result, TypeScript reports this line until there are words for it.' },
      ],
    },
    {
      stage: 'real-world', title: 'The list', sample: 'components/found-list.tsx',
      notes: [
        { lines: [7, 7], text: 'No address and no number. If it fails, the error goes up to the nearest error boundary.' },
        { lines: [10, 10], text: '`claimed` reads like a sentence. Nobody has to know the letters of the server.' },
        { lines: [13, 13], text: 'The rule is used, not written again.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A layer that only passes calls on', kind: 'overengineering', wrong: 'services/mistake-passage-wrong.ts', right: 'components/mistake-passage-right.tsx', why: 'The service decides nothing, and the data layer already does the work. For each new function you now change one file more, and each reader opens one file more. Let the component call the data layer. When a step between them has something to decide, write it then.' },
    { title: 'A failure that looks like an empty list', kind: 'implementation', wrong: 'data/mistake-empty-wrong.ts', right: 'data/mistake-empty-right.ts', why: 'The server is down, so the page gets an empty list, and says that the office never opens. Nobody sees an error, neither the visitor nor the team. An empty list is an answer, and a failure is not. Throw an error, and let the page say that it could not load the days.' },
    { title: 'A data layer that writes for the screen', kind: 'maintainability', wrong: 'data/mistake-words-wrong.ts', right: 'components/claim-button.tsx', why: 'It returns a sentence, so the caller cannot tell success from failure. A page that wants to mark the item as taken would have to compare sentences, and that breaks with the next better wording or translation. Return what happened, and let the component find the words.' },
  ],

  assessment: [
    { id: 'rename', kind: 'scenario', objective: 0, prompt: 'The app has the three layers of this lesson. The server renames label to title. What do you change?', options: [
      { text: 'The type of the server and the translation, both in data/items.ts', correct: true, because: 'Only this file uses the names of the server. The app goes on saying `name`.' },
      { text: 'Every component that shows a name', correct: false, because: 'They read `item.name`, which is a word of the app and stays the same.' },
      { text: 'The type Item, so that it matches the server again', correct: false, because: 'Then every component would have to change with it. `Item` follows the app, not the server.' },
      { text: 'Nothing, because the translation finds the new name', correct: false, because: 'It reads `row.label`, which is now missing. Every name would be empty.' },
    ] },
    { id: 'types', kind: 'boolean', objective: 0, prompt: 'When the server renames a field, TypeScript reports the lines that still use the old name.', answer: false, because: 'The type of an answer is what you wrote down about the server. TypeScript never sees the answer itself.' },
    { id: 'result', kind: 'predict', objective: 1, prompt: 'The server is overloaded and answers 503. It uses `claimItem` from this lesson, which returns `\'too-late\'` for 409 and throws for any other failure. What does `claimMessage(12)` give?', sample: 'components/question-result.ts', options: [
      { text: '“Please try again.”', correct: true, because: '503 is neither a success nor 409, so `claimItem` throws, and `catch` answers.' },
      { text: '“Someone was faster.”', correct: false, because: 'That is only for `\'too-late\'`, which stands for 409.' },
      { text: '“It is yours.”', correct: false, because: '`claimItem` returns `\'claimed\'` only when the answer is a success.' },
      { text: 'An error that the caller has to catch', correct: false, because: 'The error is caught here, and turned into a sentence.' },
    ] },
    { id: 'photo', kind: 'spot-bug', objective: 1, prompt: 'Some items have no photo, and the server answers 404 for them. Last night the server was down, and the page said that no item has a photo. Which line caused it?', sample: 'data/question-photo.ts', line: 4, because: 'Every failure becomes “no photo”. Return `null` for 404 only, and throw an error for the others.' },
    { id: 'return', kind: 'single', objective: 1, prompt: 'Why does claimItem return `\'too-late\'`, and not throw an error?', options: [
      { text: 'It is a normal result that each caller has to handle, and its type shows it', correct: true, because: 'TypeScript does not show which errors a function can throw, but it does show what it returns.' },
      { text: 'Errors are slow', correct: false, because: 'Speed is not the reason. What matters is who has to deal with it.' },
      { text: 'An error cannot carry a message', correct: false, because: 'It can. But the caller would have to look inside every error to find this case.' },
      { text: 'fetch throws no error for 409', correct: false, because: 'That is true for 500 as well, and there `claimItem` does throw.' },
    ] },
    { id: 'layer', kind: 'identify', objective: 0, prompt: 'A function takes an item and today’s date, and says whether the office may give the item to charity. Which layer does it belong to?', options: [
      { text: 'Rules', correct: true, because: 'The office decided it. It needs neither a server nor a screen.' },
      { text: 'Data', correct: false, because: 'It does not ask the server for anything, and knows no address.' },
      { text: 'Components', correct: false, because: 'Then only one screen would know the rule, and the next one would write it again.' },
      { text: 'A layer of its own between rules and data', correct: false, because: 'It decides what the rules decide. A new layer would hold nothing else.' },
    ] },
    { id: 'small', kind: 'scenario', objective: 2, prompt: 'A small app has one page. Its server was made for it, and uses the same names. A colleague wants to add services, repositories and mappers. What do you suggest?', options: [
      { text: 'One data file with the functions that ask, and more when there is something to decide', correct: true, because: 'The addresses and answers are in one place. A translation between equal names would do nothing.' },
      { text: 'All three, so that the app is ready to grow', correct: false, because: 'Until then, each change passes through files that decide nothing. A layer can be added when it is needed.' },
      { text: 'A `fetch` in each component, because the app is small', correct: false, because: 'The first change of an address, or a forgotten 500, would already reach several components.' },
      { text: 'Only the services, because components need something to call', correct: false, because: 'They can call the data file. A service that passes calls on adds nothing.' },
    ] },
  ],

  references: [
    { title: 'Next.js: Data security', url: 'https://nextjs.org/docs/app/guides/data-security' },
    { title: 'MDN: Response.ok', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Response/ok' },
    { title: 'MDN: 409 Conflict', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/409' },
    { title: 'Martin Fowler: Presentation Domain Data Layering', url: 'https://martinfowler.com/bliki/PresentationDomainDataLayering.html' },
  ],
}
