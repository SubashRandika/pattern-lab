import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'context-provider',
  cast: { frame: ['App'], square: ['UnitProvider'], ring: ['UnitContext'], circle: ['Temperature'], triangle: ['UnitSwitch'], bar: ['CityCard'] },

  recap: {
    idea: '`UnitProvider` keeps the unit in state and provides it through `UnitContext`. Any component inside it, however deep, reads it with `use`.',
    sample: 'recap.tsx',
    use: ['Many components at different depths need the same value', 'The value is a setting of the page, such as a theme, a language or a unit', 'Passing it on would go through components that never use it'],
    avoid: ['The value goes one or two levels down. A prop is clearer', 'Only the layout is in the way. Pass the component as `children`'],
    remember: [
      'A reader gets the value of the nearest provider above it, or the default without one.',
      'A component does not read its own provider. Read the value in a child.',
      'Keep the state in a provider of its own, with `children`. Then only the readers run when it changes.',
      'Give a default where one makes sense. Start with `null` where none does, and throw a clear error.',
      '`<UnitContext>` is the provider since React 19. Older code writes `<UnitContext.Provider>`.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a weather dashboard. A button switches between Celsius and Fahrenheit, and every `Temperature` on the page follows. The unit lives in `App`, so it has to travel down to them.' },
    { type: 'evolution', steps: [
      { label: '1. Pass it down', note: '`Dashboard` gets the unit and passes it to each `CityCard`, which passes it to `Temperature`. Two components carry a value that they never use.', sample: 'dashboard-1.tsx', marks: [14, 20] },
      { label: '2. The switch moves', note: 'The design puts the switch in the header. Now `Header` carries the unit and the function that changes it, also without using them.', sample: 'dashboard-2.tsx', marks: [16, 18] },
      { label: '3. A forecast', note: 'Someone adds tomorrow’s temperature to each card, and does not know about the unit. The page is in Fahrenheit, and the forecast says **“Tomorrow: 6 °C”**. TypeScript did not complain, because the prop was optional.', sample: 'dashboard-3.tsx', marks: [33, 33] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every layer carries it.** Each component between `App` and a temperature needs the prop, whether it uses it or not.',
      '**Moving things is work.** When the switch moved, two more components had to pass the unit on.',
      '**Forgetting is quiet.** A new component that is not given the unit shows the wrong one, and nothing warns you.',
    ] },
    { type: 'prose', text: 'The temperatures do not care how they got the unit. What if they could ask for it, wherever they are?' },
  ],

  concept: [
    { type: 'prose', text: 'A **context** lets a component provide a value to everything inside it, however deep, without passing props. It takes three steps.' },
    { type: 'list', items: [
      '**Create it** with `createContext`, and give it a default.',
      '**Provide it** by wrapping part of the page in `<UnitContext value={…}>`.',
      '**Read it** with `use(UnitContext)` in any component inside.',
    ] },
    { type: 'code', sample: 'basic.tsx', marks: [4, 21] },
    { type: 'prose', text: '`CityCard` knows nothing about units any more. A `Temperature` asks for the unit itself.' },
    { type: 'heading', text: 'Which value does a reader get?' },
    { type: 'list', items: [
      '**The nearest provider above it.** A provider inside another one wins for its own part of the page.',
      '**The default,** when there is no provider above it at all.',
      '**Never its own.** A component that renders a provider and reads the same context gets the value from above. Read it in a child instead.',
    ] },
    { type: 'heading', text: 'A value that changes' },
    { type: 'prose', text: 'A context does not store anything. To change the value, keep it in state, and provide the state. The best place is a component of its own, `UnitProvider`, that shows the rest of the page as `children`.' },
    { type: 'code', sample: 'units.tsx', marks: [10, 17] },
    { type: 'prose', text: 'When the unit changes, `UnitProvider` runs. Its `children` are the same elements as before, because `App` made them and did not run. So React skips the layout, and runs only the components that read the context.' },
    { type: 'table', head: ['When the unit changes', 'Does it run?'], rows: [
      ['`UnitProvider`, which owns the state', 'Yes'],
      ['Components that read `UnitContext`', 'Yes, however deep'],
      ['Components between them, passed in as `children`', 'No'],
      ['Everything inside `App`, if `App` owns the state', 'Yes. That is why the provider gets its own component'],
    ] },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['A good fit', 'Not worth it'], rows: [
      ['Settings of the page: theme, language, units', 'A value for the child right below. Pass a prop'],
      ['Something many parts need, such as the signed-in user', 'Layout in the way. Pass the component as `children`'],
      ['Parts of one component that work together', 'Values that change many times a second, such as the mouse position'],
    ] },
    { type: 'callout', title: 'In older code', text: 'Before React 19, the provider was written `<UnitContext.Provider value={…}>`, and it still works. `useContext(UnitContext)` reads the value too. The difference: `use`, new in React 19, may be called inside a condition. `useContext` follows the rules of hooks.' },
    { type: 'callout', title: 'Pattern or API?', text: '`createContext`, `use` and `useContext` are **React APIs**. A provider component that owns the state, with a hook to read or change it, is a **component pattern**, often called the provider pattern.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['No props through components that do not use them', 'A hidden dependency: a component works only inside its provider'],
      ['New readers anywhere, without touching the layout', 'Reading a component no longer shows where its values come from'],
      ['Parts of the page can have their own value', 'Every reader runs when the value changes'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Children Composition** solves many of these problems without a context. Try it first.',
      '**Where State Lives** decides which component owns the state that you provide.',
      '**Compound Components** use a context so that the parts of one component can work together.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Provide a value, read it anywhere', sample: 'basic.tsx',
      notes: [
        { lines: [4, 4], text: 'The default, used by readers that have no provider above them.' },
        { lines: [8, 10], text: 'Everything inside is in Fahrenheit. The value is fixed for now.' },
        { lines: [18, 21], text: '`use` returns the value of the nearest provider. `CityCard` in between does not take part.' },
      ],
    },
    {
      stage: 'improved', title: 'A value that changes', sample: 'state-in-app.tsx',
      notes: [
        { lines: [4, 5], text: 'Two contexts: the unit, which has a good default, and the function that changes it, which has none.' },
        { lines: [8, 15], text: '`App` keeps the unit in state and provides it. It works. But each change runs `App`, and with it the header, the main part and every card.' },
        { lines: [19, 23], text: 'The switch reads both. The `?.` is needed because the second context may be `null`.' },
      ],
    },
    {
      stage: 'recommended', title: 'A provider of its own', sample: 'units.tsx',
      notes: [
        { lines: [5, 5], text: 'Reading has a sensible default: a temperature on its own, in a test or an email, is in Celsius.' },
        { lines: [8, 8], text: 'Changing has none. It starts as `null`, and is not exported, so the only way to it is the hook below.' },
        { lines: [10, 17], text: 'The state lives here, and the page comes in as `children`. When the unit changes, only this component and the readers run.' },
        { lines: [19, 23], text: 'Outside a provider, the hook throws an error that says what is missing, instead of doing nothing.' },
      ],
    },
    {
      stage: 'typescript', title: 'A prop that wins over the context', sample: 'temperature.tsx',
      notes: [
        { lines: [5, 5], text: '`unit` is optional and typed as `Unit`, so a caller can only name one that exists.' },
        { lines: [9, 9], text: 'A unit that the caller names wins. Only without one is the context read. `use` may be called in an expression like this, unlike other hooks. TypeScript knows that `shown` is a `Unit` in both cases.' },
      ],
    },
    {
      stage: 'real-world', title: 'A part of the page with its own value', sample: 'report.tsx',
      notes: [
        { lines: [8, 8], text: 'A provider inside the page. For everything inside it, it is the nearest one.' },
        { lines: [11, 11], text: 'These temperatures are in Celsius, whatever the switch says. Those outside the report still follow it.' },
      ],
    },
  ],

  playground: {
    files: ['dashboard.tsx', 'units.tsx', 'weather.ts'], entry: 'dashboard.tsx', component: 'App',
    tryThis: [
      'Add tomorrow’s temperature to each card. Does it follow the switch without any new props?',
      'Move `UnitSwitch` into `Dashboard`. What else do you have to change?',
      'Wrap one `CityCard` in `<UnitContext value="fahrenheit">`. What happens to it when you switch?',
      'Render a `UnitSwitch` outside `UnitProvider`. What does the error say?',
    ],
  },

  applications: [
    { title: 'Themes, languages and units', why: 'Settings that the whole page follows. Components far apart read them, and a part of the page can have its own.', sample: 'report.tsx' },
    { title: 'The signed-in user', why: 'The header, the menu and the settings all need to know who is signed in. A provider loads the user once, and the rest read it.' },
    { title: 'Parts that work together', why: 'Tabs, menus and form fields share state between their parts through a context. **Compound Components** shows how.' },
    { title: 'Libraries', why: 'Routers, data libraries and design systems put their clients and settings in a context. That is why they ask you to wrap the app in their provider.' },
  ],

  mistakes: [
    { title: 'Reading the context you provide', kind: 'assumption', wrong: 'mistake-own-wrong.tsx', right: 'mistake-own-right.tsx', why: 'The heading says °C, and the temperature below it says 64 °F. `Report` reads the context from **above** its own provider, where there is none, so it gets the default. Read the value in a child, inside the provider.' },
    { title: 'Changing the shared object in place', kind: 'implementation', wrong: 'mistake-in-place-wrong.tsx', right: 'mistake-in-place-right.tsx', why: 'The click changes `settings.unit`, and the page still says 18 °C. React does not know that anything changed, because no state was set. Keep the value in state in a provider, and change it with the setter.' },
    { title: 'A context where children would do', kind: 'overengineering', wrong: 'mistake-children-wrong.tsx', right: 'mistake-children-right.tsx', why: '`Sidebar` is only in the way of `Profile`. Instead of a context, `Page` can create the `Profile` itself and pass it to `Sidebar` as `children`. The name is then an ordinary prop, easy to see and to follow.' },
    { title: 'The state in the component at the top', kind: 'performance', wrong: 'mistake-top-wrong.tsx', right: 'mistake-top-right.tsx', why: 'Each change of unit draws the rain chart again, although it shows no temperatures. The state lives in `App`, so `App` runs, and everything it renders runs with it. With the state in `UnitProvider`, the chart is a child that React can skip.' },
    { title: 'A switch that shows the choice only by colour', kind: 'accessibility', wrong: 'mistake-pressed-wrong.tsx', right: 'mistake-pressed-right.tsx', why: 'The chosen unit is marked with a class, so only people who see the colour know it. Give each button `aria-pressed`, and the group a name. A screen reader then says which unit is on.' },
  ],

  assessment: [
    { id: 'nearest', kind: 'predict', objective: 1, prompt: 'The default of `UnitContext` is Celsius. What do the three temperatures show, from top to bottom?', sample: 'question-nearest.tsx', options: [
      { text: '20 °C, 68 °F, 20 °C', correct: true, because: 'The first has no provider, so it gets the default. The others get the nearest provider above them.' },
      { text: '20 °C, 68 °F, 68 °F', correct: false, because: 'The inner provider is nearer to the third temperature, so it wins.' },
      { text: '68 °F, 68 °F, 20 °C', correct: false, because: 'A provider only reaches the components inside it. The first temperature is outside.' },
      { text: '20 °C, 20 °C, 20 °C', correct: false, because: 'Only the first one has no provider. The second is inside the one for Fahrenheit.' },
    ] },
    { id: 'own', kind: 'boolean', objective: 1, prompt: 'A component that renders `<UnitContext value="fahrenheit">` gets “fahrenheit” when it calls `use(UnitContext)` itself.', answer: false, because: 'A component reads the provider above it, not its own. Its children get “fahrenheit”.' },
    { id: 'runs', kind: 'identify', objective: 2, prompt: '`UnitProvider` owns the unit, and `App` passes `Header` and `Dashboard` to it as children. Which components run when the unit changes?', options: [
      { text: '`UnitProvider`, `UnitSwitch` and each `Temperature`', correct: true, because: 'The provider has new state, and the others read the context. The layout came from `App`, which did not run.' },
      { text: 'Everything inside `UnitProvider`', correct: false, because: 'The children are the same elements as before, so React skips those that do not read the context.' },
      { text: 'Only each `Temperature`', correct: false, because: 'The provider runs too, because its state changed, and the switch reads the unit for its label.' },
      { text: '`App` and everything inside it', correct: false, because: '`App` holds no state here, so nothing makes it run.' },
    ] },
    { id: 'app-state', kind: 'spot-bug', objective: 2, prompt: 'Every change of unit draws the slow map again, although it shows no temperatures. Which line makes that happen?', sample: 'question-app-state.tsx', line: 6, because: 'The state lives in `App`, so each change runs `App` and everything it renders. Move it into a provider that gets the page as `children`.' },
    { id: 'one-level', kind: 'scenario', objective: 0, prompt: 'A `Card` passes its `title` to `CardHeader`, the child right below it. Should the title go into a context?', options: [
      { text: 'No, a prop is clearer', correct: true, because: 'One level is what props are for. The reader sees at once where the title comes from.' },
      { text: 'Yes, contexts are faster than props', correct: false, because: 'They are not. Every reader runs when the value changes, just as with props.' },
      { text: 'Yes, in case the header moves deeper one day', correct: false, because: 'Add the context when that happens. Until then, it hides a simple connection.' },
      { text: 'Only if the title changes often', correct: false, because: 'How often it changes does not matter here. One level down is a prop.' },
    ] },
    { id: 'settings', kind: 'scenario', objective: 0, prompt: 'The theme, the language and the signed-in user are needed by components all over the app. What do you do?', options: [
      { text: 'Provide them through contexts near the top of the app', correct: true, because: 'They are settings of the whole page, needed at many depths. That is what contexts are for.' },
      { text: 'Pass them as props through every component', correct: false, because: 'Then every layer carries them, and a new component can be forgotten.' },
      { text: 'Keep them in variables outside React', correct: false, because: 'React would not know when they change, and nothing would update.' },
      { text: 'Read them from Local Storage in every component', correct: false, because: 'Each component would read on its own, and none would know when another changes them.' },
    ] },
    { id: 'default', kind: 'single', objective: 1, prompt: 'What does `use(UnitContext)` return when there is no provider above the component?', options: [
      { text: 'The default given to `createContext`', correct: true, because: 'That is what the default is for. With `null` as the default, you decide what that means, such as an error.' },
      { text: '`undefined`', correct: false, because: 'Only if the default is `undefined`.' },
      { text: 'It throws an error', correct: false, because: 'React does not. Your own hook can, if a missing provider is a mistake.' },
      { text: 'The value of the last provider anywhere on the page', correct: false, because: 'A provider only reaches the components inside it.' },
    ] },
    { id: 'everything', kind: 'boolean', objective: 2, prompt: 'When the value of a context changes, React runs every component inside the provider.', answer: false, because: 'It runs the components that read it. Others run only if something else makes them, for example a parent that ran.' },
  ],

  challenge: {
    title: 'A bakery in two languages', kind: 'refactor', objective: 1,
    brief: 'A small bakery site can be read in English and German. The language travels through props, and the footer was forgotten: it stays in English. Share the language through a context, so that every part follows, and a preview can show the other language.',
    instructions: [
      'Write `LanguageProvider`. It keeps the chosen language, and shares it with everything inside it.',
      'The title, `Article` and the footer read the language themselves. Without a provider, they are in English.',
      '`LanguageSwitch` changes the language, and marks the chosen button with `aria-pressed`.',
      'The preview shows the article in the language that is not chosen.',
      'Changing the language runs only the components that read it.',
      'Export `Site`, `LanguageProvider`, `LanguageSwitch` and `Article`, without props. Keep the texts, `main`, `footer` and the preview.',
    ],
    hints: [
      'Which components need the language, and which only pass it on? Only the first kind should know about it.',
      'Create a context with `"en"` as its default, so that an `Article` on its own is in English. Read it with `use`.',
      '`LanguageProvider` keeps the language in state and returns `<LanguageContext value={language}>{children}</LanguageContext>`. The switch also needs `setLanguage`: give it a second context, which starts as `null`.',
      'The preview reads the language, and then provides the other one around its `Article`. A component does not read its own provider, which is exactly what you need here.',
    ],
    starter: ['challenge/starter/site.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/site.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Two contexts, each with the right start: the language has a default, because English is a good answer anywhere. Changing it has none, because a switch outside the provider is a mistake.' },
      { type: 'code', sample: 'challenge/solution/site.tsx', marks: [10, 20] },
      { type: 'prose', text: 'The provider keeps the state and shows its `children` as they came. That is why a layout inside it did not run when the language changed: only the readers did.' },
    ],
  },

  references: [
    { title: 'React: Passing data deeply with context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'React: createContext', url: 'https://react.dev/reference/react/createContext' },
    { title: 'React: use', url: 'https://react.dev/reference/react/use' },
    { title: 'React: Scaling up with a reducer and context', url: 'https://react.dev/learn/scaling-up-with-reducer-and-context' },
  ],
}
