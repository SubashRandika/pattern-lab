import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'real-time-ui',
  cast: { frame: ['KitchenPage'], square: ['useOrders'], circle: ['kitchen'], triangle: ['mergeOrders'], ring: ['orders'], bar: ['loadOrders'] },

  recap: {
    idea: 'Listen first, then load a copy, and load it again after every break. Let each message in by its id and version, so that it may come twice or late.',
    sample: 'recap.ts',
    use: ['Orders, chats, prices, or the progress of a long job', 'Several people change the same thing'],
    avoid: ['It changes rarely, and a minute late is fine: ask again now and then', 'Only this person changes it'],
    remember: [
      'Nobody repeats what was sent during a break.',
      'An open connection is no proof that anything arrives.',
      'Say on the page how fresh it is.',
      'Something that was removed needs a message too.',
      'Use a WebSocket only when both sides have much to say.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A restaurant puts a screen into its kitchen. `KitchenPage` shows the `orders` to cook, and new ones should appear by themselves. The server, `kitchen`, can send a copy of everything with `loadOrders`, and it can announce each change as it happens.' },
    { type: 'evolution', steps: [
      { label: '1. Load, then listen', note: 'The page loads the orders, then adds each message to the list. A guest orders while the copy is on its way: **that order never appears.** A cook serves the soup: it is in the list twice, once open and once served.', sample: 'orders-1.ts', marks: [9, 14] },
      { label: '2. Listen from the start', note: 'Now it listens at once, and each order is in the list only once. But a message can be faster than the copy, and then **the copy throws it away**. And when the Wi-Fi drops for ten seconds, the order of those ten seconds is still missing an hour later.', sample: 'orders-2.ts', marks: [8, 8] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Two sources tell one story.** The copy and the messages travel separately, and either can arrive first.',
      '**A break is silent.** The messages of that time are not waiting for you. The page looks fine, and is wrong.',
      '**It works on your desk.** With a fast network and no breaks, you never see any of this.',
    ] },
    { type: 'prose', text: 'No message says “you have missed something”. How can the page still be sure that it shows everything?' },
  ],

  concept: [
    { type: 'prose', text: 'Do not try to prevent that messages are lost, late or sent twice. Write the page so that it does not matter. That takes one rule for the order of events, and one for what may enter the list.' },
    { type: 'heading', text: 'Listen first, then load' },
    { type: 'prose', text: '`useOrders` listens, and waits until the connection is open. Only then does it call `loadOrders`. Whatever happens before the copy is made is in the copy. Whatever happens after it comes as a message. After a break the connection opens again, and the same code loads again. **So a break needs no code of its own.**' },
    { type: 'heading', text: 'Let in only what is newer' },
    { type: 'code', sample: 'merge-orders.ts', marks: [8, 13] },
    { type: 'prose', text: 'Every order has an `id`, and a `version` that the server raises with each change. `mergeOrders` lets an order in if it is new, or newer. The copy goes through the same door as the messages. Now nothing depends on who comes first, and the same message may come ten times.' },
    { type: 'callout', title: 'What is gone needs a message too', text: 'If the server simply deletes an order, the next copy does not mention it, and your page keeps it. Let the server send “served” or “cancelled” as a change, and keep such orders in the copy for a while.' },
    { type: 'heading', text: 'Say how fresh it is' },
    { type: 'prose', text: 'A page that is not up to date looks exactly like one that is. So say it in words: connecting, live, or no connection. “Live” means that the connection is open **and** the copy has arrived. Keep the old orders on the screen during a break, because they are better than an empty page.' },
    { type: 'prose', text: 'A connection can also die without a word, for example when the Wi-Fi fails. For a while, the browser still says that it is open. Let the server say something every few seconds, and stop trusting the connection when that does not come.' },
    { type: 'heading', text: 'Which kind of connection?' },
    { type: 'table', head: ['Way', 'Who can speak', 'Good for'], rows: [
      ['Ask again every minute', 'The page asks, the server answers', 'What changes rarely, or may be late'],
      ['Server-Sent Events, with `EventSource`', 'Only the server', 'Orders, news, prices, progress'],
      ['WebSocket', 'Both, at any time', 'Drawing together, games, “is typing…”'],
    ] },
    { type: 'list', items: [
      '**Changes of your own** do not need a WebSocket. Send them as usual, with a form or `fetch`.',
      '**`EventSource` comes back by itself** after most breaks. After an answer such as 503 it gives up, so offer a button.',
      '**A WebSocket never comes back by itself.** You write that part, or use a library.',
      '**Look at your server too.** Both need one that keeps connections open. Many hosts end a function after its answer.',
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Changes appear within moments, for everybody', 'An open connection for every page that is open'],
      ['Breaks repair themselves', 'The server has to count versions'],
      ['The page knows whether it can be trusted', 'More cases to test than with a page that loads once'],
    ] },
    { type: 'callout', title: 'Where it belongs', text: 'The browser brings `EventSource` and `WebSocket`, and React has nothing special for them. What you learn here is a **state technique**: how news from outside enters state without harm.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Effect Events** lets a listener play a sound at the newest volume, without connecting again.',
      '**External Stores** shares one connection between many parts, and runs only those that need it.',
      '**Recovering from Failure** explains how long to wait before each new try.',
      '**Server State and Client State** has caches. A message can tell a cache that its copy is old.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'The message only says: read again', sample: 'read-again.ts',
      notes: [
        { lines: [16, 16], text: 'What the message says is not used. Each one is a reason to load everything again. For a few messages a minute, this is all you need.' },
        { lines: [11, 13], text: 'Two copies can be on their way. Only the newest question counts.' },
        { lines: [12, 12], text: 'If a copy does not arrive, the page keeps the last one. With many messages, copies would overtake each other all the time.' },
      ],
    },
    {
      stage: 'improved', title: 'One door for all news', sample: 'merge-orders.ts',
      notes: [
        { lines: [10, 10], text: 'The same version again, or an older one: it stays outside.' },
        { lines: [15, 15], text: 'Nothing new: the same list goes back, so React has nothing to change on the page.' },
        { lines: [16, 16], text: 'Sorted by id, the oldest order is on top, whichever arrived first.' },
      ],
    },
    {
      stage: 'recommended', title: 'Catch up, and be honest', sample: 'use-orders.ts',
      notes: [
        { lines: [28, 28], text: '`onOpen` runs the first time, and after every break. Each time, the page catches up.' },
        { lines: [18, 21], text: 'The orders of any copy are welcome. But only a copy of the present connection may say “live”.' },
        { lines: [22, 23], text: 'The connection is there, and the copy failed. Then the page is not up to date, and says so.' },
        { lines: [10, 10], text: '`again` changes a number in the list of the effect. The old connection is closed, and a new one begins.' },
      ],
    },
    {
      stage: 'real-world', title: 'With real Server-Sent Events', sample: 'order-events.ts',
      notes: [
        { lines: [11, 11], text: 'The browser keeps this connection, and opens it again after most breaks.' },
        { lines: [12, 12], text: 'It reports every opening, also the later ones. That is all that `useOrders` needs.' },
        { lines: [14, 14], text: 'An error can mean “I will try again” or “I give up”. For the page it is the same: not live, with a button to connect again.' },
        { lines: [3, 3], text: 'The type is the border. The hook does not know whether a server, a WebSocket or a test is behind it.' },
      ],
    },
  ],

  playground: {
    files: ['use-orders.ts', 'merge-orders.ts', 'kitchen-page.tsx', 'app.tsx', 'kitchen.ts'], entry: 'app.tsx', component: 'App',
    tryThis: [
      'Cut the Wi-Fi, let a guest order, and bring it back. When does the order appear?',
      'In `useOrders`, write `onOpen: () => setStatus(\'live\')`. What does a page that says Live not show?',
      'Take the line with `continue` out of `mergeOrders`, and send an order twice. Why is it still one line?',
    ],
  },

  applications: [
    { title: 'Kitchens, warehouses and deliveries', why: 'Several people work from one list. A line that is missing means that somebody waits for nothing.', sample: 'use-orders.ts' },
    { title: 'Chats and comments', why: 'Messages have an id from the server, and the same door lets in the older ones when somebody scrolls up.', sample: 'merge-orders.ts' },
    { title: 'Progress of a long job', why: 'The server speaks and the page listens. Server-Sent Events are enough, and the last message says that it is done.', sample: 'order-events.ts' },
    { title: 'Prices and measured values', why: 'Only the newest value counts, so an older one is thrown away. Many values a second are shown together, once for each frame.', sample: 'mistake-frames-right.ts' },
    { title: 'A list that others edit too', why: 'A message “something has changed” is enough, and the page loads the list again.', sample: 'read-again.ts' },
  ],

  mistakes: [
    { title: 'Live, because the connection is open', kind: 'assumption', wrong: 'mistake-live-wrong.tsx', right: 'mistake-live-right.tsx', why: 'The Wi-Fi of the kitchen fails, and the browser may not notice for a long time. The page goes on saying Live while nothing arrives. Ask the server to say something every ten seconds. If nothing comes for 25, the page no longer claims to be live.' },
    { title: 'Buttons that move away', kind: 'implementation', wrong: 'mistake-moves-wrong.tsx', right: 'mistake-moves-right.tsx', why: 'The cook reaches for the first button. A new order appears above it, and the finger lands on the wrong dish. Put new things at the end, where they move nothing. If they have to be on top, let them wait behind a button that says how many there are.' },
    { title: 'Reading every order aloud', kind: 'accessibility', wrong: 'mistake-aloud-wrong.tsx', right: 'mistake-aloud-right.tsx', why: 'With `aria-live` on the list, a screen reader is asked to read each new order, and `assertive` lets it interrupt whatever the person is listening to. Give the news a short line of its own, with `role="status"`. The list is there for those who want the details.' },
    { title: 'A render for every message', kind: 'performance', wrong: 'mistake-frames-wrong.ts', right: 'mistake-frames-right.ts', why: 'A hundred messages in a moment make a hundred renders, and nobody can see most of them. Collect them, and show them together in the next frame. Do this only when messages come that fast. In a hidden tab there are no frames, so the news waits until somebody looks.' },
    { title: 'A connection in every component', kind: 'maintainability', wrong: 'mistake-many-wrong.tsx', right: 'mistake-many-right.tsx', why: 'Each call of the hook listens and loads for itself, so two parts of one page can show different things. Browsers also open only a few connections to a server that speaks HTTP/1.1, and further requests have to wait. Listen once, and hand the orders down.' },
    { title: 'A WebSocket for the soup of the day', kind: 'overengineering', wrong: 'mistake-menu-wrong.tsx', right: 'mistake-menu-right.tsx', why: 'It changes once a day, and a connection stays open all day for it. The code for connecting again is longer than the rest. Ask every ten minutes: the question is short, a failure repairs itself with the next one, and every server can answer.' },
  ],

  assessment: [
    { id: 'gap', kind: 'single', objective: 0, prompt: 'A page loads its list, and starts to listen when the list is there. What can it miss?', options: [
      { text: 'What changed after the copy was made, and before it listened', correct: true, because: 'It is not in the copy, and nobody was there to hear it. So listen first, and load then.' },
      { text: 'What changed before the copy was made', correct: false, because: 'All of that is in the copy.' },
      { text: 'Nothing, because the server keeps the messages', correct: false, because: 'A server sends to those who are connected. Do not count on more, unless you have built it.' },
      { text: 'Only messages that come twice', correct: false, because: 'Those are not missed. They are a different problem, which versions solve.' },
    ] },
    { id: 'merge', kind: 'predict', objective: 0, prompt: 'What does the console show?', sample: 'question-merge.ts', options: [
      { text: '`["Fish 2", "Soup 1"]`', correct: true, because: 'The late message has an older version of the fish, and stays outside. The second soup has the same version as the first.' },
      { text: '`["Fish 1", "Soup 1"]`', correct: false, because: 'It arrives later, but its version is older. The version decides, not the time.' },
      { text: '`["Fish 2", "Soup 1", "Soup 1"]`', correct: false, because: 'Orders are kept by id, so the soup can be there only once.' },
      { text: '`["Soup 1"]`', correct: false, because: 'The fish was known, and nothing takes it away. The page may hide served orders, but the list keeps them.' },
    ] },
    { id: 'break', kind: 'spot-bug', objective: 0, prompt: 'After a break, the page says that it is live, and one order is missing. Which line has to do more?', sample: 'question-spot.ts', line: 10, because: 'The connection is open again, but nobody asked what happened in the meantime. `onOpen` has to load a copy, and say “live” when it has arrived.' },
    { id: 'gone', kind: 'scenario', objective: 0, prompt: 'A guest cancels, and the server deletes the order. After its next copy, the kitchen still shows it, and cooks it. What is the best repair?', options: [
      { text: 'The server keeps it for a while, with a new version that says “cancelled”', correct: true, because: 'Then the message and the copy both tell the page, and it does not matter which arrives.' },
      { text: 'The page replaces its list with each copy', correct: false, because: 'Then an order that is newer than the copy is thrown away.' },
      { text: 'The page loads a copy every second', correct: false, because: 'The copy does not mention the order, so loading more often changes nothing.' },
      { text: 'The server sends a message “deleted”, and nothing else changes', correct: false, because: 'If that message falls into a break, the order stays for good.' },
    ] },
    { id: 'gives-up', kind: 'boolean', objective: 1, prompt: '`EventSource` connects again by itself, whatever goes wrong.', answer: false, because: 'After a lost connection it does. But when the server answers with an error, such as 503, it gives up for good. A page needs a way to begin again.' },
    { id: 'status', kind: 'single', objective: 1, prompt: 'The connection has been gone for a minute. What should the kitchen see?', options: [
      { text: 'The orders so far, and a line that says new ones may be missing', correct: true, because: 'The old orders are still useful, and the cook knows to ask.' },
      { text: 'An empty page with an error', correct: false, because: 'The orders that are known still have to be cooked.' },
      { text: 'The orders so far, and no message, so that nobody worries', correct: false, because: 'Then nobody asks the waiters, and guests wait.' },
      { text: 'A turning circle instead of the list', correct: false, because: 'It hides what is known, for as long as the break lasts.' },
    ] },
    { id: 'which', kind: 'identify', objective: 2, prompt: 'Which of these needs a WebSocket?', options: [
      { text: 'A board where five people draw at the same time, and see each other’s pens', correct: true, because: 'Every page sends and receives many small messages a second.' },
      { text: 'The result of a football match', correct: false, because: 'Only the server has news. Server-Sent Events are enough.' },
      { text: 'A bar that shows how far an upload has been processed', correct: false, because: 'The page only listens here too.' },
      { text: 'The opening hours of a shop', correct: false, because: 'Load them once. They can wait for the next visit.' },
    ] },
    { id: 'choose', kind: 'scenario', objective: 2, prompt: 'A team page shows who is on holiday today. Somebody wants it “in real time”. What do you suggest?', options: [
      { text: 'Load it again every few minutes, and when somebody comes back to the tab', correct: true, because: 'It changes a few times a day. Nobody notices a few minutes, and any server can do it.' },
      { text: 'A WebSocket, because it is the fastest', correct: false, because: 'Speed is not needed here, and you would have to write everything for breaks.' },
      { text: 'Server-Sent Events, because only the server speaks', correct: false, because: 'It would work, but keeps a connection open all day for two or three changes.' },
      { text: 'Load it again every second', correct: false, because: 'That is thousands of questions with the same answer.' },
    ] },
  ],

  challenge: {
    title: 'No dish forgotten', kind: 'fix', objective: 0,
    brief: 'Waiters look at `PassScreen` to see which dishes are ready. It worked while you tried it. On a busy evening, dishes get cold: some never appear, some are there twice, and some come back after a waiter has taken them. And it says Live whatever happens. The server is fine. Repair the screen.',
    instructions: [
      'A dish that arrives before the copy stays on the screen.',
      'A message that comes twice counts once, and an older one changes nothing.',
      'After a break, the dishes of that time appear.',
      'It says “Live” only while there is a connection and its copy has arrived. Otherwise it says “Not up to date”.',
      'When the screen leaves, it stops listening.',
    ],
    hints: [
      'Every dish has an `id` and a `version`. Write a function that takes the known dishes and some news, and lets in only what is newer.',
      'Send the copy through the same function as the messages. Then it does not matter which arrives first.',
      '`onOpen` runs the first time and after every break. That is the moment to load a copy.',
      'A copy can arrive when its connection is gone already. Count the connections, and let only the newest one say Live. Do not forget to return what `listen` gives you.',
    ],
    starter: ['challenge/starter/pass-screen.tsx', 'challenge/starter/app.tsx', 'challenge/starter/counter.ts'],
    solution: ['challenge/solution/pass-screen.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The solution does not look for each fault. It has **one door, `merge`, and one moment to catch up, `onOpen`**. With that, no dish is missing, doubled or back again.' },
      { type: 'code', sample: 'challenge/solution/pass-screen.tsx', marks: [23, 56] },
      { type: 'prose', text: 'The word Live needs a little more. It is true only if the copy belongs to the present connection, so the effect counts them. The dishes of an older copy are still welcome, because `merge` lets in only what is newer.' },
    ],
  },

  references: [
    { title: 'React: Synchronizing with effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { title: 'MDN: Using server-sent events', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events' },
    { title: 'MDN: WebSocket', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket' },
    { title: 'MDN: ARIA live regions', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions' },
  ],
}
