import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'observer-and-pub-sub',
  cast: { frame: ['Railway'], square: ['trainPassed'], circle: ['Sensor'], triangle: ['Bell'], bar: ['useListen'] },

  recap: {
    idea: 'One part tells that something has happened, and does not know who listens. Whoever cares joins a list, and leaves it again.',
    sample: 'recap.ts',
    use: ['Parts far apart react to the same event', 'Code outside React has news for the page'],
    avoid: ['Parts show a value: use state or a store', 'A child tells its parent: use a prop'],
    remember: [
      'An event is gone after it was told. Who comes later has missed it.',
      'Who joins must leave. Return the leaving from the effect.',
      'Tell in an event handler, never while rendering.',
      'One listener that fails must not silence the others.',
    ],
  },

  discover: [
    { type: 'prose', text: 'On a model railway, a train passes a sensor. Then a bell rings, and a log book writes the train down. Soon there will be a lamp and a loudspeaker too. All of them wait for the same moment, and have nothing else in common.' },
    { type: 'evolution', steps: [
      { label: '1. The track knows everybody', note: 'The function `pass` sets the state of the bell, and then that of the log book. For two parts on one page, **this is good code**. But each new part changes this function, and its state has to move up here. After ten parts, the track knows the whole railway.', sample: 'track-1.tsx', marks: [8, 11] },
      { label: '2. The bell stays silent', note: 'So the track only says which train was the last, and each part watches that value in an effect. The first train rings the bell. The same train comes round again, and **nothing happens**: “IC 7” is still “IC 7”, so nothing has changed for React.', sample: 'track-2.tsx', marks: [6, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Something that happens is not a value.** Two trains with one name are two events, and one value.',
      '**The parts are far apart.** The loudspeaker is in the header, and the log book in a dialog.',
      '**Some of the news comes from outside React**, such as from the code that talks to the server.',
    ] },
    { type: 'prose', text: 'How can the sensor say “a train has passed” without knowing who wants to hear it?' },
  ],

  concept: [
    { type: 'prose', text: 'In the **observer pattern**, whoever is interested puts a function on a list. When something happens, every function on the list is called. In **publish and subscribe**, short pub/sub, this list is a thing of its own, between those who tell and those who listen. Neither side knows the other. Such a thing is often called an event bus.' },
    { type: 'code', sample: 'track-events.ts', marks: [4, 4] },
    { type: 'prose', text: '`trainPassed` is one bus for one kind of news, and its type says what the news holds. `Sensor` calls `trainPassed.tell`. `Bell` calls `useListen`. The two files do not import each other.' },
    { type: 'heading', text: 'An event or a value?' },
    { type: 'prose', text: 'Answer this first, because most mistakes begin here:' },
    { type: 'table', head: ['Ask', 'An event', 'A value'], rows: [
      ['The question', 'What has just happened?', 'How is it now?'],
      ['Example', 'A train has passed', 'There is a train on the track'],
      ['Who comes later', 'Has missed it, and that is fine', 'Has to know it'],
      ['Where it belongs', 'An event bus, or a function as a prop', 'State, a context or a store'],
    ] },
    { type: 'prose', text: 'One cause can bring both. A barrier has to be closed **while** a train is there. That is a value, even if a sensor caused it.' },
    { type: 'heading', text: 'In React, look nearer first' },
    { type: 'list', items: [
      '**A child tells its parent:** hand down a function as a prop.',
      '**Neighbours share something:** keep it in the state of the parent.',
      '**Many parts show a value:** use a context or a store.',
      '**Parts far apart react to an event, or the news comes from outside React:** now a bus is worth it.',
    ] },
    { type: 'heading', text: 'Join and leave' },
    { type: 'prose', text: 'A bus lives outside of React, so an effect connects a part to it. The function `listen` gives back a function that leaves, and the effect returns it. **Without that, parts that are long gone still react.** `useListen` does it for everybody. It also uses an Effect Event, so that a bell that was made quiet rings quietly, without leaving and joining again.' },
    { type: 'heading', text: 'What a good bus takes care of' },
    { type: 'list', items: [
      '**A listener that fails.** In a simple loop, its error stops the loop, and those after it hear nothing. Our bus catches the error and reports it.',
      '**A list that changes during an event.** The bus goes through a copy. So nobody is left out, and who joins now hears only the next event.',
      '**Nothing more.** It keeps no news. If you need the last one, you need a store.',
    ] },
    { type: 'heading', text: 'When nobody seems to hear' },
    { type: 'prose', text: 'A bus calls its listeners at once. In React, that makes the moment important. If a child tells something in its effect when it appears, its parent does not hear it, because **the effects of children run first**, and the parent has not joined yet. Tell events in event handlers, and in code that waits for a server.' },
    { type: 'heading', text: 'What the browser brings' },
    { type: 'prose', text: '`EventTarget` is a bus that is already there, with `addEventListener` and `dispatchEvent`. It survives a listener that fails. But TypeScript does not know what your events hold.' },
    { type: 'prose', text: '`BroadcastChannel` reaches the other tabs of the same site, but not the channel that sends. We tried it with two tabs. Every message is copied on the way, so it can hold data, and no functions.' },
    { type: 'prose', text: 'You can also send an event of your own from an element of the page. It moves up through the **elements**, not through your components. From a portal, a React click reaches the component around it, and your own event does not.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A new part changes no other file', 'From the sensor, you do not see what will happen'],
      ['Code outside React can reach the page', 'A listener that is forgotten stays'],
      ['Parts can come and go', 'No news for those who come late'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Observer and pub/sub are **design patterns**, much older than React. React has no bus of its own. `useEffect` and `useEffectEvent` are the React APIs that connect one, and `EventTarget` and `BroadcastChannel` belong to the browser.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**External Stores** has the same list of listeners, and keeps a value.',
      '**Effect Events** explains how the newest settings reach a listener.',
      '**Real-Time UI** is about news from a server, and what was missed.',
      '**Removing Unnecessary Effects** shows what to do instead of watching a value in an effect.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'The bus', sample: 'create-bus.ts',
      notes: [
        { lines: [9, 11], text: 'Whoever joins gets the way out at the same time. Nobody has to keep the listener to remove it.' },
        { lines: [14, 14], text: 'The `[...listeners]` is a copy. While it is worked through, the list itself may change.' },
        { lines: [15, 19], text: 'An error stays with the one who made it. `reportError` hands it to the browser, where the console and your error tracking find it.' },
        { lines: [25, 25], text: 'The type of a bus. Everything that has `listen` and `tell` of this kind will do.' },
      ],
    },
    {
      stage: 'improved', title: 'A hook that leaves by itself', sample: 'use-listen.ts',
      notes: [
        { lines: [5, 5], text: 'An Effect Event always uses the newest `react`, with the newest state in it.' },
        { lines: [7, 7], text: '`listen` returns the function that leaves, and the effect returns it to React. Only another `bus` makes it join anew.' },
      ],
    },
    {
      stage: 'recommended', title: 'A part that listens', sample: 'bell.tsx',
      notes: [
        { lines: [9, 11], text: 'What the bell does is in the file of the bell. Nobody else knows that it exists.' },
        { lines: [10, 10], text: 'The function sets state from the state before, so two trains in the same moment are two rings.' },
        { lines: [17, 21], text: 'The setting is plain state. The listener reads it when a train comes.' },
      ],
    },
    {
      stage: 'real-world', title: 'For all open tabs', sample: 'create-tab-bus.ts',
      notes: [
        { lines: [7, 7], text: 'What comes from another tab is told here. It is not sent on, so it does not go round in circles.' },
        { lines: [11, 14], text: 'The channel does not reach the one who sends, so this tab is told directly.' },
        { lines: [9, 16], text: 'It has `listen` and `tell`, so `useListen` works with it, without a change.' },
      ],
    },
  ],

  playground: {
    files: ['create-bus.ts', 'use-listen.ts', 'railway.tsx', 'bell.tsx', 'log-book.tsx', 'sensor.tsx', 'track-events.ts'], entry: 'railway.tsx', component: 'Railway',
    tryThis: [
      'Put the log book away, let a train pass, and take it out again. Which trains does it know?',
      'Write a `Lamp` that goes on when a train passes, and add it to `Railway`. Which files did you not have to touch?',
      'Let the bell throw an error when it hears a train. What does the log book do? Then take `try` out of the bus.',
    ],
  },

  applications: [
    { title: 'The session is over', why: 'The code that asks the server learns it first. It is no component, so it tells the page, and the page shows the form to sign in.', sample: 'api.ts' },
    { title: 'Signed out in every tab', why: 'Somebody signs out in one tab. The others hear it too, and do not go on showing private data.', sample: 'create-tab-bus.ts' },
    { title: 'Statistics', why: 'What is counted changes often, and no component should have to know about it.', sample: 'count-events.ts' },
    { title: 'Maps, players and games', why: 'Code that is not React has its own loop, and tells the page when something has happened.', sample: 'with-event-target.ts' },
    { title: 'A log for developers', why: 'It listens while its panel is open, and costs nothing while it is closed.', sample: 'log-book.tsx' },
  ],

  mistakes: [
    { title: 'A value sent as an event', kind: 'assumption', wrong: 'mistake-value-wrong.tsx', right: 'mistake-value-right.tsx', why: 'It works while the barrier is on the page the whole time. If it appears when the train is there already, it has missed the event, and **stands open in front of a train**. That the track is taken is true for a while, so it is a value. Keep it in state above, and hand it down.' },
    { title: 'Listening without leaving', kind: 'implementation', wrong: 'mistake-leave-wrong.tsx', right: 'mistake-leave-right.tsx', why: 'One word is missing: `return`. In development, Strict Mode runs the effect twice, so one train counts as two. That is a help, because it shows the fault. In production, each visit to the page leaves another listener behind. Use a hook that leaves by itself.' },
    { title: 'A child that tells its own parent', kind: 'overengineering', wrong: 'mistake-parent-wrong.tsx', right: 'mistake-parent-right.tsx', why: 'With one train on the page, nobody notices. With two, a click on one button makes **both** trains fast, because both listen to the same bus. A prop goes to exactly one parent, and TypeScript checks it.' },
    { title: 'One event that causes the next', kind: 'maintainability', wrong: 'mistake-chain-wrong.tsx', right: 'mistake-chain-right.tsx', why: 'The lamp waits for the bell, and the bell for the train. Take the bell away, and the lamp stays dark, in a file that nobody has touched. With a few more links, nobody can say what a train will do. Let each part listen to **the thing that really happened**.' },
  ],

  assessment: [
    { id: 'order', kind: 'predict', objective: 0, prompt: 'What does the console show?', sample: 'question-order.ts', options: [
      { text: 'Bell: RE 2, Log: RE 2, Log: S 5', correct: true, because: 'Nobody listened to the first train. The second was heard by both, and the third only by the log.' },
      { text: 'Bell: IC 7, Log: IC 7, Bell: RE 2, Log: RE 2, Log: S 5', correct: false, because: 'A bus keeps no news. When IC 7 came, the list was empty.' },
      { text: 'Bell: RE 2, Log: RE 2', correct: false, because: '`stop` belongs to the bell. The log still listens to S 5.' },
      { text: 'Bell: RE 2, Log: RE 2, Bell: S 5, Log: S 5', correct: false, because: 'The bell has left before S 5 came.' },
    ] },
    { id: 'which', kind: 'identify', objective: 1, prompt: 'Which of these is an event, and not a value?', options: [
      { text: 'A payment has been refused', correct: true, because: 'It happens at one moment. Two refusals are two events, even if they look the same.' },
      { text: 'The number of articles in the basket', correct: false, because: 'A part that appears later has to show it as well. It is a value.' },
      { text: 'Whether the visitor is online', correct: false, because: 'It is true for a while. That it changes is an event, but the page shows how it is now.' },
      { text: 'The chosen language', correct: false, because: 'Every part needs it at any time, also those that come later.' },
    ] },
    { id: 'parent', kind: 'scenario', objective: 1, prompt: 'A date picker is inside a form. When a date is chosen, the form has to know it. What do you use?', options: [
      { text: 'A function that the form hands to the picker as a prop', correct: true, because: 'The two stand next to each other. The way is short, typed, and leads to one form.' },
      { text: 'An event bus, so that the picker can be used anywhere', correct: false, because: 'With a prop, it can too. With a bus, two forms on one page would hear each other’s dates.' },
      { text: 'An effect in the form that watches the picker', correct: false, because: 'The form cannot see the state of the picker. And choosing the same date again would change nothing.' },
      { text: '`BroadcastChannel`', correct: false, because: 'It is for other tabs. The form is in the same one.' },
    ] },
    { id: 'render', kind: 'spot-bug', objective: 2, prompt: 'A lamp listens to `tooFast` with `useListen`. It never goes on, and there is an error in the console. Which line causes it?', sample: 'question-spot.tsx', line: 8, because: 'It tells while rendering. There, React refuses to call an Effect Event, and a plain listener that sets state gives a warning. Tell it where the speed is changed, in the event handler.' },
    { id: 'late', kind: 'boolean', objective: 0, prompt: 'A part that begins to listen gets the last event right away.', answer: false, because: 'The bus of this lesson keeps nothing. If a part has to know the last one, it is a value, and belongs in state or a store.' },
    { id: 'error', kind: 'single', objective: 0, prompt: 'Three functions listen. The first throws an error. What happens in a bus that has a plain loop, without `try`?', options: [
      { text: 'The other two hear nothing, and the error reaches the one who told', correct: true, because: 'An error ends the loop. So a broken bell stops the log, and even the sensor.' },
      { text: 'The other two hear it, as with `EventTarget`', correct: false, because: '`EventTarget` takes care of that. A loop of your own does not, until you write it.' },
      { text: 'React catches the error in an error boundary', correct: false, because: 'Boundaries catch errors of rendering and of effects. A listener is called by the bus, not by React.' },
      { text: 'The first is taken off the list', correct: false, because: 'Nobody does that. It fails again at the next event.' },
    ] },
    { id: 'silent', kind: 'scenario', objective: 2, prompt: 'A bell reacts to every train twice in development, and once in production. After some visits to other pages and back, it reacts four times in production too. What is wrong?', options: [
      { text: 'The effect does not return the function that leaves', correct: true, because: 'Each time the part appears, one more listener stays behind. Strict Mode shows it at once, by running the effect twice.' },
      { text: 'Strict Mode is switched on', correct: false, because: 'It only makes the fault visible. Without it, you would find out in production.' },
      { text: 'The sensor tells each train twice', correct: false, because: 'Then it would be twice in production as well, from the beginning.' },
      { text: 'The bus should keep each listener only once', correct: false, because: 'Each time the part appears, it brings a new function. For the bus, they are different ones.' },
    ] },
    { id: 'tabs', kind: 'boolean', objective: 2, prompt: 'What a tab sends with BroadcastChannel also arrives at the channel that sent it.', answer: false, because: 'It reaches all the others. If the own tab has to react too, tell it directly.' },
  ],

  challenge: {
    title: 'The haunted station', kind: 'fix', objective: 2,
    brief: 'At a small station, a loudspeaker and the doors listen to the trains. Strange things happen. Doors that were taken out still open. The loudspeaker was set to German and speaks English. And when one part is broken, others say nothing. **All the faults are in `news.ts`**, in the bus and in its hook. Repair both.',
    instructions: [
      'Everybody who listens hears each event once.',
      'Whoever leaves hears nothing more. The others stay, even if somebody leaves in the middle of an event.',
      'When one listener fails, the others still hear the event.',
      'A part that has gone from the page hears nothing.',
      'A part reacts with its newest settings, and does not leave and join when it renders again.',
    ],
    hints: [
      '`pop` removes the last listener, whoever it is. With a `Set`, you can delete exactly the one that leaves.',
      'Go through a copy of the list when you tell an event. Then it does not matter who leaves meanwhile.',
      'One `try` around the whole loop is not enough. Each call needs its own.',
      'The effect has to return what `listen` gives back. For the newest settings, put `react` into `useEffectEvent`.',
    ],
    starter: ['challenge/starter/news.ts', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/news.ts'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The bus has a `Set`, so each listener takes away only itself. It tells the news to a copy of the list, and every call has a `try` of its own:' },
      { type: 'code', sample: 'challenge/solution/news.ts', marks: [21, 29] },
      { type: 'prose', text: 'The hook returns the function that leaves, so nobody haunts the station any more. The Effect Event reads the newest language when a train comes. That is why the effect does not depend on it, and joins only once.' },
    ],
  },

  references: [
    { title: 'React: Separating Events from Effects', url: 'https://react.dev/learn/separating-events-from-effects' },
    { title: 'React: You Might Not Need an Effect', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
    { title: 'MDN: EventTarget', url: 'https://developer.mozilla.org/en-US/docs/Web/API/EventTarget' },
    { title: 'MDN: BroadcastChannel', url: 'https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel' },
  ],
}
