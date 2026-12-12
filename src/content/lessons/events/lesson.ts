import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'events',
  cast: { frame: ['App'], square: ['Overlay'], circle: ['close'], triangle: ['Dialog'], bar: ['<button>'], ring: ['event'] },

  recap: {
    idea: 'You give an element a function. React calls it with an `event`, and then goes on to the handlers of the elements around it.',
    sample: 'recap.tsx',
    use: ['Something has to happen because a person did something', 'A component wants to tell the page that something happened'],
    avoid: ['Nobody did anything, and it should happen anyway. That is a case for an effect', 'You only want to show a value. Do that while rendering'],
    remember: [
      'Pass the function, do not call it: `onClick={save}`.',
      '`target` is where it began. `currentTarget` is the element with this handler.',
      '`preventDefault` stops the browser. `stopPropagation` stops the way up, and hides the event from the page.',
      'A real button works with the keyboard. A `<div>` does not.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a photo album. To rename a photo, a small dialog opens over the page. A click on the grey area around it should close it, as people expect.' },
    { type: 'prose', text: 'That is one line of code. Then people start to use it.' },
    { type: 'evolution', steps: [
      { label: '1. Click outside to close', note: 'You put the handler on the grey area. But the dialog is **inside** that area. Someone clicks into the text field to type, and the dialog closes.', sample: 'rename-1.tsx', marks: [3, 3] },
      { label: '2. Stop the event', note: 'An answer on the internet says `stopPropagation`. The dialog works now. But a menu on the same page closes when you click anywhere, and for clicks in the dialog **it stays open**. It never hears of them.', sample: 'rename-2.tsx', marks: [7, 11] },
      { label: '3. Press Enter', note: 'Somebody types a title and presses Enter. The title is saved, and then **the whole page loads again**. The album is back at the start, and everything unsaved is gone.', sample: 'rename-3.tsx', marks: [6, 6] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**More than one handler hears the same click.** The order, and who else is listening, cannot be seen at the place where you write yours.',
      '**The browser has plans of its own.** It follows links and sends forms, whether you have a handler or not.',
      '**A quick fix breaks something far away.** Stopping an event helps this component, and takes the event from all the others.',
    ] },
    { type: 'prose', text: 'What happens between a click and your function, and how can a handler tell **which clicks are meant for it**?' },
  ],

  concept: [
    { type: 'prose', text: 'An event handler is a function that you give to an element. React calls it when the event happens, and hands it an object that describes the `event`.' },
    { type: 'heading', text: 'Give the function, do not call it' },
    { type: 'table', head: ['You write', 'What happens'], rows: [
      ['`onClick={save}`', 'React calls `save` when somebody clicks'],
      ['`onClick={() => save(photo)}`', 'The same, with something to pass on'],
      ['`onClick={save()}`', '`save` runs at once, while rendering, and at every render after that'],
    ] },
    { type: 'heading', text: 'The way up' },
    { type: 'prose', text: 'A click on a button is also a click on the dialog around it, and on the page around that. So after the handler of the button, React calls the handlers of the elements around it, from the inside to the outside. This is called **bubbling**. Nearly all events do it.' },
    { type: 'list', items: [
      '`event.target` is the element **where it began**. It stays the same on the whole way.',
      '`event.currentTarget` is the element **whose handler is running**.',
      'If the two are equal, the event began on this very element, and not on something inside it.',
    ] },
    { type: 'prose', text: 'That is the answer to the dialog. `Overlay` hears every click, and calls `close` only for the ones that began on itself. Nobody else has to change.' },
    { type: 'code', sample: 'dialog.tsx', marks: [13, 22] },
    { type: 'heading', text: 'Two ways to say stop' },
    { type: 'table', head: ['Method', 'What it stops', 'Use it'], rows: [
      ['`event.preventDefault()`', 'What the **browser** would do: follow the link, send the form', 'Often, above all in `onSubmit`'],
      ['`event.stopPropagation()`', 'The way **up** to other handlers', 'Rarely. The rest of the page never hears of it'],
    ] },
    { type: 'callout', title: 'Handlers may change things', text: 'A component must not change anything while it renders. A handler may: it runs because a person did something, and once for each time. Saving, sending and setting state belong here.' },
    { type: 'heading', text: 'Events of your own components' },
    { type: 'prose', text: 'Your component can have such props too. Give them a name that starts with `on`, and says what happened in the words of your application: `onRate`, `onAdd`. Pass on the **value**, and keep the browser’s event to yourself. Then the component can change inside, and nobody else notices.' },
    { type: 'callout', title: 'One listener is enough', text: 'Elsewhere you may have learned to put one handler on a list instead of one on each row, to save work for the browser. React already does this. It listens once, at the root of the page, so a handler on every row costs next to nothing.' },
    { type: 'callout', title: 'Pattern or API?', text: '`onClick` and the event object are part of **React DOM**. They follow the events of the browser closely, with small differences. `onChange`, for example, is called at every letter.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['The handler stands next to the element it belongs to', 'Seeing at a glance who else hears the event'],
      ['Handlers come and go with their component. There is nothing to remove', 'Events outside your components, such as the size of the window. Those need an effect'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**State Basics** explains why the state in a handler is the one from the last render.',
      '**Controlled and Uncontrolled Components** uses `onChange` to let the page decide about a value.',
      '**Custom Hooks** shows how to listen to the window, and how to stop listening.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'With and without an argument', sample: 'photos.tsx',
      notes: [
        { lines: [11, 11], text: 'The small function around it lets you pass the photo. It is made for each button, and called when that button is clicked.' },
        { lines: [12, 12], text: 'Nothing to pass on, so the name of the function is enough. Without brackets.' },
      ],
    },
    {
      stage: 'improved', title: 'Ask where it began', sample: 'dialog.tsx',
      notes: [
        { lines: [14, 16], text: 'Clicks from inside the dialog arrive here as well. Only those on the grey area itself close it.' },
        { lines: [8, 8], text: 'The button does its own work, and does not have to know about the area around it.' },
      ],
    },
    {
      stage: 'recommended', title: 'Events in your own words', sample: 'stars.tsx',
      notes: [
        { lines: [3, 3], text: '`onRate` says what happened, and passes a number. Whether it was a click, a key or a swipe is not the page’s concern.' },
        { lines: [12, 12], text: 'Because it passes the value alone, `setStars` fits without anything in between.' },
      ],
    },
    {
      stage: 'typescript', title: 'Handlers with types', sample: 'typed.tsx',
      notes: [
        { lines: [6, 6], text: 'Written in place, a handler needs no types: TypeScript knows them. A handler with a name does. `HTMLInputElement` says that there is a `value`.' },
        { lines: [7, 7], text: '`event.key` is the name of the key, such as `Escape`, `Enter` or `a`.' },
        { lines: [8, 11], text: 'The form is sent by Enter or by the button. Both arrive here, and the first line keeps the browser from loading the page again.' },
      ],
    },
    {
      stage: 'real-world', title: 'The dialog, complete', sample: 'rename.tsx',
      notes: [
        { lines: [10, 10], text: 'A click on the grey area closes it.' },
        { lines: [11, 11], text: 'Here bubbling helps. Wherever the focus is in the dialog, the Escape key arrives at this one handler.' },
        { lines: [13, 13], text: 'Enter saves the title, and the page stays.' },
        { lines: [16, 16], text: 'In a form, every button sends it, unless you say `type="button"`. A finished dialog also keeps the focus inside. The browser’s `<dialog>` element does that for you.' },
      ],
    },
  ],

  playground: {
    files: ['dialog.tsx'], entry: 'dialog.tsx', component: 'App',
    tryThis: [
      'In `clicked`, remove the condition, so that it always calls `close`. Then click Save.',
      'Log `event.target` and `event.currentTarget` in `clicked`, and click in different places.',
      'Write `onClick={setSaved(true)}` on the button. Read what the console says.',
      'Close the photo when somebody presses Escape. Which element should hear the key?',
    ],
  },

  applications: [
    { title: 'Forms', why: 'One `onSubmit` on the form catches Enter and the button. It prevents the browser from loading the page, and passes on what was typed.' },
    { title: 'Menus and lists with arrow keys', why: 'The arrow keys are pressed on one of the items, and the handler stands on the element around them. Bubbling brings every key to one place.', sample: 'menu-keys.tsx' },
    { title: 'Layers: dialogs and menus', why: 'They close on a click outside and on Escape. Both need an answer to the same question: did this begin inside or outside?', sample: 'rename.tsx' },
    { title: 'Component libraries', why: 'Props such as `onOpenChange` or `onValueChange` pass on a value. The library can change its elements later, and your code stays the same.' },
  ],

  mistakes: [
    { title: 'Calling the handler instead of passing it', kind: 'implementation', wrong: 'mistake-call-wrong.tsx', right: 'mistake-call-right.tsx', why: 'All photos are removed as soon as the page appears. `remove(photo)` is a call, so it runs while rendering, and `onClick` gets its result. TypeScript refuses this one. In plain JavaScript, nobody warns you.' },
    { title: 'Reading the wrong element', kind: 'assumption', wrong: 'mistake-target-wrong.tsx', right: 'mistake-target-right.tsx', why: 'It works when you hit the edge of the button, and not when you hit the word. Then `target` is the `<b>` inside, which has no value. The button that has the handler is `currentTarget`. The `as` hid this from TypeScript.' },
    { title: 'Stopping the wrong thing', kind: 'implementation', wrong: 'mistake-stop-wrong.tsx', right: 'mistake-stop-right.tsx', why: 'The question appears, and the download starts anyway. `stopPropagation` only keeps other handlers from hearing the click. To stop the browser from following the link, use `preventDefault`.' },
    { title: 'Only for the mouse', kind: 'accessibility', wrong: 'mistake-hover-wrong.tsx', right: 'mistake-hover-right.tsx', why: 'Someone who moves with the Tab key never sees the explanation, and a screen reader never reads it. Show it on focus too, and connect the two with `aria-describedby`.' },
    { title: 'One handler for a whole list', kind: 'overengineering', wrong: 'mistake-list-wrong.tsx', right: 'mistake-list-right.tsx', why: 'It finds the row in the page and reads the name from an attribute. React already listens only once, so this saves nothing. And a list item cannot be reached with the keyboard. A button in each row is shorter, and everybody can use it.' },
    { title: 'Letting the browser’s event out', kind: 'maintainability', wrong: 'mistake-leak-wrong.tsx', right: 'mistake-leak-right.tsx', why: 'The page now knows that `Size` is a `<select>`. Make it a row of buttons, and every page that uses it breaks, because there is no `event.target.value` any more. Pass on the size.' },
  ],

  assessment: [
    { id: 'pass', kind: 'identify', objective: 0, prompt: '`remove` needs the name of a photo. Which button removes it when somebody clicks?', options: [
      { text: '`<button onClick={() => remove(photo)}>`', correct: true, because: 'This passes a function. React calls it at the click, and it calls `remove`.' },
      { text: '`<button onClick={remove(photo)}>`', correct: false, because: 'This calls `remove` while rendering, before anybody has clicked.' },
      { text: '`<button onClick={remove}>`', correct: false, because: 'React calls it with the event, so `remove` gets an event and not a photo.' },
      { text: '`<button onClick="remove(photo)">`', correct: false, because: 'That is how HTML does it. React wants a function, not a text.' },
    ] },
    { id: 'order', kind: 'predict', objective: 1, prompt: 'The user clicks the button. What is logged, in order?', sample: 'question-order.tsx', options: [
      { text: 'button, photo, frame', correct: true, because: 'The event begins at the button and goes up, from the inside to the outside.' },
      { text: 'frame, photo, button', correct: false, because: 'That is the way down. Handlers such as `onClick` run on the way up.' },
      { text: 'button', correct: false, because: 'The button does not stop the event, so the elements around it hear it too.' },
      { text: 'All three, in any order', correct: false, because: 'The order is always the same.' },
    ] },
    { id: 'word', kind: 'spot-bug', objective: 1, prompt: 'A click on the word “Sepia” passes `undefined`. A click on the edge of the button works. Which line reads from the wrong element?', sample: 'mistake-target-wrong.tsx', line: 4, because: '`target` is whatever was hit, and here that is the `<b>`. `currentTarget` is the button that has the handler.' },
    { id: 'default', kind: 'boolean', objective: 2, prompt: '`event.stopPropagation()` in `onSubmit` keeps the browser from loading the page again.', answer: false, because: 'It only stops the way up to other handlers. What the browser does is stopped by `event.preventDefault()`.' },
    { id: 'outside', kind: 'scenario', objective: 1, prompt: 'A click on the grey area should close a dialog, and a click inside should not. The page also counts all clicks. What do you write in the handler of the grey area?', options: [
      { text: 'Close it only if `event.target` is `event.currentTarget`', correct: true, because: 'The click began on the grey area itself. And the page still hears every click.' },
      { text: 'Close it always, and call `stopPropagation` in the dialog', correct: false, because: 'The dialog stays open, but the page no longer hears the clicks inside it.' },
      { text: 'Close it always, and call `preventDefault` in the dialog', correct: false, because: 'That does not stop the event on its way up, so the dialog would still close.' },
      { text: 'Compare the position of the mouse with the size of the dialog', correct: false, because: 'It can work, but you would be calculating something that the event already tells you.' },
    ] },
    { id: 'enter', kind: 'scenario', objective: 2, prompt: 'A form has a text field and a Save button. Both Enter and the button should save, without loading the page again. Where do you put the handler?', options: [
      { text: 'In `onSubmit` of the form, with `preventDefault`', correct: true, because: 'Enter and the button both send the form, so one handler covers both.' },
      { text: 'In `onClick` of the button', correct: false, because: 'The browser also clicks the button on Enter, so it saves. But nothing stops it from sending the form and loading the page.' },
      { text: 'In `onKeyDown` of the field', correct: false, because: 'Then the button does nothing of its own, and the form is still sent.' },
      { text: 'In `onChange` of the field', correct: false, because: 'That would save at every letter.' },
    ] },
    { id: 'name', kind: 'single', objective: 0, prompt: 'You write a component that lets people choose a colour. Which prop is best for telling the page about the choice?', options: [
      { text: '`onChoose`, called with the colour', correct: true, because: 'It says what happened, and passes what the page needs.' },
      { text: '`onClick`, called with the event', correct: false, because: 'The page would have to find the colour in the event, and to know how your component is built.' },
      { text: '`setColour`, called with the colour', correct: false, because: 'It works, but it tells the page what to do with the choice. The page may want to do something else.' },
      { text: '`handleClick`, called without anything', correct: false, because: 'Then the page does not learn which colour it was.' },
    ] },
    { id: 'batch', kind: 'boolean', objective: 1, prompt: 'A click runs three handlers on its way up, and each one sets state. React renders after all three are done, not in between.', answer: true, because: 'React collects the changes while the event is on its way, and then renders once.' },
  ],

  challenge: {
    title: 'A field for tags', kind: 'fix', objective: 2,
    brief: 'Photos get tags. In `TagInput`, people type a word and press Enter, or click × to remove one. But Enter also saves the photo, × saves it too, and the page never hears some of the clicks. Repair the field, so that it works well inside any form.',
    instructions: [
      'Enter calls `onAdd` with the word, without spaces around it, and then empties the field.',
      'Enter does not send the form around the field.',
      'Enter does nothing if there is no word.',
      'The × calls `onRemove` with its tag, and does not send the form.',
      'The page around the field still hears every click.',
      'Backspace in an empty field calls `onRemove` with the last tag. If there is text, it only deletes a letter.',
    ],
    hints: [
      'Sort the problems first. Which of them come from the browser, and which from the way up through the page? There is a method for each, and one of them is in the starter code for no good reason.',
      'In a form, the browser sends it when someone presses Enter in a field. `event.preventDefault()` in your key handler stops that.',
      'Every button in a form sends it, unless it has `type="button"`.',
      'For Backspace, look at `text` in your handler. It still has the value from before this key, so it is empty only if there was nothing to delete.',
    ],
    starter: ['challenge/starter/tag-input.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/tag-input.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Two things came from the **browser**: Enter sends a form, and so does every button without a type. Those are prevented, each in its place. Nothing has to be stopped on its way **up**, so the page hears everything.' },
      { type: 'code', sample: 'challenge/solution/tag-input.tsx', marks: [8, 18] },
      { type: 'prose', text: 'One more thing for a real product: people who write Japanese or Chinese press Enter to choose a word while they type. During that time `event.nativeEvent.isComposing` is true, and your handler should leave the key alone.' },
    ],
  },

  references: [
    { title: 'React: Responding to events', url: 'https://react.dev/learn/responding-to-events' },
    { title: 'React DOM: the event object', url: 'https://react.dev/reference/react-dom/components/common' },
    { title: 'MDN: Event bubbling', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling' },
  ],
}
