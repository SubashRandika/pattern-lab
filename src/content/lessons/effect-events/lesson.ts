import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'effect-events',
  cast: { frame: ['PracticeRoom'], square: ['Metronome'], circle: ['bpm'], triangle: ['volume'], bar: ['onBeat'] },

  recap: {
    idea: 'An effect starts again when a value in its list changes. `useEffectEvent` makes a function that the effect can call to read other values, always the newest, without starting again.',
    sample: 'metronome.tsx',
    use: ['An effect needs a value, and a change of that value should not start it again', 'A timer or a listener has to read the newest props and state'],
    avoid: ['The effect should follow the value: then it belongs in the list', 'Somebody clicked: use a plain function'],
    remember: [
      'Call it only from effects, and from what they start.',
      'Leave it out of the list, and do not hand it on.',
      'Called in a cleanup, it reads the newest values too. Pass what belongs to the old run.',
      'It needs React 19.2 or newer.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a metronome for musicians. `PracticeRoom` has two sliders, one for the tempo and one for the volume. `Metronome` gets both numbers, as `bpm` and `volume`, and clicks at each beat.' },
    { type: 'prose', text: 'A timer is outside React, so it belongs in an effect. The effect uses both numbers. Which of them go into its list?' },
    { type: 'evolution', steps: [
      { label: '1. Both, as the rule says', note: 'Each number is in the list. Somebody moves the volume slowly, and **the metronome goes silent** until they let go. Every small step stops the timer and starts it again, so the next beat never comes.', sample: 'metronome-1.tsx', marks: [13, 13] },
      { label: '2. Only the tempo', note: 'You take `volume` out, and switch off the lint rule. Now the beat is steady, but **the volume does nothing**. The timer knows only the volume it was started with.', sample: 'metronome-2.tsx', marks: [13, 14] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**One list, two wishes.** A new tempo needs a new timer. A new volume does not. The list knows no difference.',
      '**Both faults are quiet.** There is no error. One is noticed only while a slider moves, and the other only after it.',
      '**It grows.** Next come the kind of sound and a switch to mute it. Each is one more reason to start again.',
    ] },
    { type: 'prose', text: 'The effect should follow the tempo, and only look at the volume. How do you say that?' },
  ],

  concept: [
    { type: 'prose', text: 'Split the code in two. What has to follow a value stays in the effect. What only happens at some moment, such as one click of the metronome, goes into an **effect event**.' },
    { type: 'code', sample: 'metronome.tsx', marks: [7, 15] },
    { type: 'prose', text: '`useEffectEvent` takes a function and gives one back. Whenever the timer calls `onBeat`, it runs with the props and state of the newest render. So it reads the `volume` of now, and the effect lists only `bpm`.' },
    { type: 'heading', text: 'Which values go where?' },
    { type: 'prose', text: 'Ask one question for each value: **if it changes, must the effect stop and start again?**' },
    { type: 'table', head: ['The value', 'Again?', 'Where you read it'], rows: [
      ['The tempo of a timer', 'Yes', 'In the effect, and in its list'],
      ['The room of a connection', 'Yes', 'In the effect, and in its list'],
      ['The volume of the next click', 'No', 'In the event'],
      ['Whether sounds are muted', 'No', 'In the event'],
    ] },
    { type: 'heading', text: 'Newest, also in the cleanup' },
    { type: 'prose', text: 'An event always reads the newest render. That is true in a cleanup too, and there it can surprise you. When the song changes from Blues to Waltz, the cleanup for Blues runs after the render for Waltz. An event that reads `song` there gets Waltz.' },
    { type: 'prose', text: 'So hand over what belongs to one run as an argument: `onLeft(song)`. The effect still knows its own song. The event adds what should be newest.' },
    { type: 'heading', text: 'The rules' },
    { type: 'list', items: [
      '**Call it from an effect**, or from something that the effect started, such as a timer or a listener. All three kinds of effect may call it.',
      '**Do not call it while rendering.** React stops with an error.',
      '**Do not put it in a list.** It is a new function at every render, so the effect would start again each time.',
      '**Do not hand it to another component or hook.** Keep it beside the effect that needs it.',
    ] },
    { type: 'prose', text: 'The lint rule for hooks reports a call while rendering or in a click handler, an event in a list, and one that is handed on. In a click handler React itself says nothing, so keep the rule on.' },
    { type: 'heading', text: 'Try these first' },
    { type: 'list', items: [
      '**Somebody clicked?** A handler reads the newest values anyway.',
      '**You only need the last state to work out the next?** Pass a function to the setter: `setBeats((n) => n + 1)`.',
      '**The effect does two things?** Make two effects, each with its own list.',
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['An effect that starts again only when it should', 'A list that names every value the effect depends on'],
      ['The newest values, without a ref of your own', 'The warning when you put a value in the wrong place'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`useEffectEvent` is a **React API**, new in React 19.2. An effect event is not a DOM event: nobody clicks, and your effect decides when it happens.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Effects** explains the list and the cleanup.',
      '**Composing Hooks** uses an effect event for a function that a hook receives.',
      '**Removing Unnecessary Effects** helps when no effect is needed at all.',
      '**Refs** holds values that rendering does not use.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Follow one value, read another', sample: 'metronome.tsx',
      notes: [
        { lines: [7, 10], text: 'What happens at one beat. It reads `volume` when the beat comes, not when the timer starts.' },
        { lines: [13, 13], text: 'The timer calls the event. A slider that moves does not disturb it.' },
        { lines: [15, 15], text: 'Only `bpm` is left. The lint rule agrees, and nothing is switched off.' },
      ],
    },
    {
      stage: 'recommended', title: 'Pass what belongs to one run', sample: 'practice-log.tsx',
      notes: [
        { lines: [14, 14], text: 'The cleanup hands over its own `song` and time. By then, the props already belong to the next song.' },
        { lines: [8, 10], text: '`bpm` and `save` are read from the newest render: the tempo the player reached, and whichever function the page passes.' },
        { lines: [9, 9], text: 'Songs that were only opened for a moment do not count. That includes the extra stop and start of Strict Mode in development.' },
      ],
    },
    {
      stage: 'real-world', title: 'Before React 19.2', sample: 'with-ref.tsx',
      notes: [
        { lines: [5, 8], text: 'Older code keeps the newest value in a ref. It is written in a layout effect, because a ref must not be changed while rendering.' },
        { lines: [12, 12], text: 'The timer reads the ref at each beat. This works, and you need not hurry to replace it.' },
        { lines: [15, 15], text: 'The ref never changes itself, so it is not in the list. With an event, the ref and its effect are gone.' },
      ],
    },
  ],

  playground: {
    files: ['metronome.tsx', 'practice-room.tsx', 'sound.ts'], entry: 'practice-room.tsx', component: 'PracticeRoom',
    tryThis: [
      'Drag Volume, and watch Beats and the console. Then drag Tempo.',
      'Call `playClick(volume)` in the timer, and list `volume`. Drag it again.',
      'Back in the event, set the list to `[]`. What does Tempo do now?',
    ],
  },

  mistakes: [
    { title: 'Hiding a value that matters', kind: 'assumption', wrong: 'mistake-hidden-wrong.tsx', right: 'mistake-hidden-right.tsx', why: 'Somebody changes the tempo from 120 to 60. The page says “60 beats a minute”, and the metronome still clicks 120 times a minute. The event reads `bpm`, but nobody calls it again. The list is empty and the lint rule is content, so nothing warns you. A value that the timer must follow belongs in the effect.' },
    { title: 'Saying goodbye to the wrong room', kind: 'implementation', wrong: 'mistake-goodbye-wrong.tsx', right: 'mistake-goodbye-right.tsx', why: 'Somebody moves from Room 1 to Room 2. The page joins Room 1, **leaves Room 2**, and joins Room 2. When the cleanup runs, the event already reads the new room. Pass the old one: the effect that joined it still knows it.' },
    { title: 'Handing the event to a child', kind: 'maintainability', wrong: 'mistake-child-wrong.tsx', right: 'mistake-child-right.tsx', why: 'The slider silences the beat again. The event is a new function at every render, and the child’s effect lists it, as it should list any function it receives. Hand over a plain function, and make the event where the effect is. The lint rule reports the wrong version.' },
    { title: 'An event that nothing needs', kind: 'overengineering', wrong: 'mistake-needless-wrong.tsx', right: 'mistake-needless-right.tsx', why: 'The event only reads `beats` to add one. If two beats come before the next render, both add to the same number, and one is lost. A function for the setter counts both, needs no event, and keeps the list as short.' },
  ],

  assessment: [
    { id: 'again', kind: 'identify', objective: 0, prompt: 'An effect plays a radio station while its page is open. Which value must start it again?', options: [
      { text: 'The address of the station', correct: true, because: 'Another address is another stream. The old one has to stop.' },
      { text: 'The name of the listener, sent along with each song they like', correct: false, because: 'It is only read at the moment it is sent.' },
      { text: 'Whether to show a message when a new song begins', correct: false, because: 'It matters when the song begins, and not to the stream.' },
      { text: 'The language of that message', correct: false, because: 'The next message can use the new language. The music should go on.' },
    ] },
    { id: 'later', kind: 'predict', objective: 1, prompt: 'The page shows Blues. Half a second later, it shows Waltz. What is logged first?', sample: 'question-later.tsx', options: [
      { text: 'Blues Waltz', correct: true, because: 'The argument was fixed when the timer started. `song` in the event comes from the newest render.' },
      { text: 'Blues Blues', correct: false, because: 'That would be a plain function made in the first render. An event reads the newest one.' },
      { text: 'Waltz Waltz', correct: false, because: 'The first timer handed over its own song, which was Blues.' },
      { text: 'Waltz Blues', correct: false, because: 'It is the other way round: the argument is old, and what the event reads is new.' },
    ] },
    { id: 'react', kind: 'boolean', objective: 0, prompt: '`Metronome` reads `volume` only in `onBeat`. When the volume changes, React stops the timer and starts it again.', answer: false, because: 'React looks only at the list, and `volume` is not in it. The component renders again, and the next beat reads the new volume.' },
    { id: 'render', kind: 'boolean', objective: 2, prompt: 'An effect event may be called while rendering, if it only reads a value.', answer: false, because: 'React stops with an error, whatever the event does. While rendering, you have the newest value already.' },
    { id: 'room', kind: 'spot-bug', objective: 0, prompt: 'The page says “Rehearsing in Room 2”, and the notes still come from Room 1. Which line hides the room from the effect?', sample: 'question-room.tsx', line: 8, because: 'The effect must follow `room`, but reads it in an event. So the lint rule cannot ask for it. Connect in the effect itself, and list `room`. `muted` is right where it is.' },
    { id: 'button', kind: 'scenario', objective: 2, prompt: 'A button “Test the sound” should play the same click as `onBeat`, at the chosen volume. What do you do?', options: [
      { text: 'Write a plain function that plays the click, and call it from the button and from the event', correct: true, because: 'A click handler comes from the newest render, so it knows the volume.' },
      { text: 'Give `onBeat` to the button', correct: false, because: 'It may only be called from effects. The lint rule reports it, although React does not stop you.' },
      { text: 'Set a state in the button, and play the sound in an effect', correct: false, because: 'Somebody clicked, so the handler is the place for it.' },
      { text: 'Make a second effect event for the button', correct: false, because: 'It has the same rule: only effects may call it.' },
    ] },
    { id: 'cleanup', kind: 'single', objective: 1, prompt: 'A cleanup calls an event that reads `song`. It runs because the song changed from Blues to Waltz. What does the event read?', options: [
      { text: 'Waltz', correct: true, because: 'React has already rendered with Waltz, and an event reads the newest render. Pass Blues as an argument.' },
      { text: 'Blues, because the cleanup belongs to Blues', correct: false, because: 'The cleanup itself knows Blues. The event does not.' },
      { text: 'Nothing, because the song is gone', correct: false, because: 'The event works in a cleanup. It only reads newer values than you may expect.' },
      { text: 'React stops with an error', correct: false, because: 'A cleanup is a part of the effect, so the call is allowed.' },
    ] },
  ],

  references: [
    { title: 'React: useEffectEvent', url: 'https://react.dev/reference/react/useEffectEvent' },
    { title: 'React: Separating events from effects', url: 'https://react.dev/learn/separating-events-from-effects' },
    { title: 'React 19.2', url: 'https://react.dev/blog/2025/10/01/react-19-2' },
  ],
}
