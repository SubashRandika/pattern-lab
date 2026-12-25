# Phase 40: Twenty-Ninth Batch of Lessons

**Goal:** Publish Class Components, Higher-Order Components, Container and Presentational Components, Reading Old React Code, and the guide “Custom Hooks, Render Props or Higher-Order Components”. They make the whole path Working with Existing Code, the last path without a lesson. PatternLab then has 94 of its 98 lessons, and all 12 guides.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 39 report and in CURRICULUM.md section 7. Phase 39 was merged as pull request #35.

**Method:** As in Phases 12 to 39. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check.

**Status:** approved by the product owner on 2026-12-25.

## Constraints

- Content only. No change to the app, and no new dependency. The app already has the category Legacy React and the label for legacy topics. No published topic has used them yet, so they are looked at with care.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `class-components`, `higher-order-components`, `container-and-presentational`, `reading-old-react-code`, and the guide `hooks-render-props-or-hocs`.
- All four lessons are **legacy**. Each says why the technique existed, what replaced it, and what is still right about it. None recommends it for new code. The one exception, an error boundary, is named.
- **Class Components** and **Higher-Order Components** are full lessons with all nine sections. Their challenges check what the learner's code does, not how it is written.
- **Container and Presentational Components** and **Reading Old React Code** are short, with the five sections of the other short lessons. They end at Proficient, and say so.
- Code that the installed React has removed is shown to read, not to run in the playground. A test shows what happens to it.
- “It works, so leave it” is a right answer. No lesson tells a team to rewrite an app only because it is old.
- Nothing is taught twice. Already taught:
  - an error boundary, and why it is a class (Error Boundaries)
  - `forwardRef`, string refs, and the ref of a class component (Refs as Props)
  - writing a custom hook (Custom Hooks), and a function as a child (Render Props)
  - effects that follow a value and clean up (Effects), and updates that use the old state (State Basics)
  - `memo` and what breaks it (Memoization)
  - a component that does not know the server (Layers and Data Access)
- **Class Components** owns the class itself: `this`, one state object, the lifecycle methods, `PureComponent`, and the way to a function.
- **Higher-Order Components** owns a function that takes a component and returns one: what it hides, what it loses, and how a hook takes its place while old pages go on working.
- **Container and Presentational Components** owns the split between a part that gets data and a part that shows it. The part that shows is still a good idea. The rule of two components for everything is not.
- **Reading Old React Code** owns recognising old code: what each piece is, whether it still runs, and what to write now. It links to the lessons and does not repeat them.
- **The guide** owns the choice between the three ways to share behaviour.
- No text names a planned lesson. The limits for recaps, tables, code lines and drawings are as in Phase 39.
- Example worlds not used before: an ice rink, a costume hire, a recycling centre, a stamp dealer, and a karaoke bar for the guide.

## Checked before planning

Tried on 2026-12-25 with React 19.3.1, React DOM and TypeScript 6.0.3, in temporary tests that are removed again.

**Classes**

| What | What happened |
| --- | --- |
| A method handed over without binding it | “Cannot read properties of undefined (reading 'setState')” |
| `setState({ a: 9 })` with `a` and `b` in the state | `b` stayed: a class merges, and `useState` replaces |
| A message sent with a wait, while the page changes from Ann to Bo | **The class said “sent to Bo”. The function said “sent to Ann”** |
| A changed prop | `componentDidUpdate` ran, and `componentDidMount` did not run again |
| Strict Mode | Constructor and render twice, then mounted, removed and mounted |
| `PureComponent` with a changed array | It did not run, and showed the old length |
| A hook in `render` | “Invalid hook call” |

So the move from a class to a function can change what a page does. The message is the best example, and is the heart of the lesson.

**Higher-order components**

| What | What happened |
| --- | --- |
| The page gives `user`, and the wrapper gives `user` too | The wrapper won, without a word |
| A static function on the component inside | It was gone from the wrapped one |
| A `ref`, with a function as the wrapper that spreads its props | **It arrived**, since React 19 hands it over as a prop |
| The same, with a class as the wrapper | The page got the wrapper |
| Wrapped while rendering | **The typed text was lost** when the page rendered again |
| `memo` inside a wrapper that makes a new function | It ran every time |

- Common advice says that a ref never passes a higher-order component. In React 19 this is only true of some. The lesson says which.
- Types: a wrapper written with `P & Injected` could not work out what the page has to give. It needed the type written out. With `Omit`, it needed a cast.

**Old code, in React 19.3.1**

| Piece | What happened |
| --- | --- |
| `ReactDOM.render`, `hydrate`, `findDOMNode`, `unmountComponentAtNode` | Gone |
| `React.createClass`, `createFactory`, `PropTypes` | Gone |
| A string ref | An error |
| **`defaultProps` on a function** | **Ignored, without a word.** On a class it works |
| **`propTypes`** | **Never called, without a word** |
| Legacy context | The value was missing, with an error in the console |
| `componentWillMount`, `componentWillReceiveProps`, `componentWillUpdate` | They ran, with a warning |
| The same with `UNSAFE_` | They ran. Only Strict Mode warned |
| `useFormState` | It worked, with an error that names `useActionState` |
| `react-dom/test-utils` | Only `act` is left |

The silent ones are the dangerous ones, so the lesson sorts old code by this: gone, silent, warned about, and fine.

**The React Compiler**, in its standard setting, changed a function component. It left a class alone, and also a component written inside a higher-order component.

**Not checked:** older versions of React, which are not installed, so what the lesson says about them comes from documentation as far as known. The same goes for Redux's `connect`, Relay, and codemods. The lessons say so where it matters.

**To be checked while writing:** each lifecycle method beside its effect; `getSnapshotBeforeUpdate`, for which there is no hook; a wrapper around a hook, used by an old class; and class components in the playground.

## The lessons and the guide

| | The problem | What it shows |
| --- | --- | --- |
| Class Components (full, intermediate, legacy) | An ice rink's app has a class that shows how many skates are left in a size. Somebody changes the size, and the number stays that of the old one. Nobody in the team has written a class before | How to read a class: `this`, state, the lifecycle. Why one job is spread over three methods. The same component as a function, step by step, and what may change on the way. When to leave it. **Visualization:** the class and the function when the size changes and when the part goes. **Challenge:** a class with real faults becomes a function that has none |
| Higher-Order Components (full, intermediate, legacy) | A costume hire wraps its pages with `withCustomer`, `withStock` and `withPrices`. A page shows the wrong price, and no line in it says where `price` comes from | What a wrapper does, and why it was the way to share before hooks. Collisions, lost static functions, refs, a wrapper made while rendering. A hook inside, and the old wrapper around it. `memo` and `lazy` also take a component and return one, and they stay. **Visualization:** where a prop comes from, through three wrappers. **Challenge:** move the logic into a hook, and keep the old wrapper working for its pages |
| Container and Presentational Components (short, intermediate, legacy) | A recycling centre's app has 30 files that end in `Container`. Most only hand on what they get | What the split was for, and what a hook does better. What stays: a part that only takes props is easy to test, to show in a story and to use twice. When a component is worth splitting |
| Reading Old React Code (short, intermediate, legacy) | A stamp dealer's shop from 2016 has to move to React 19. It starts, and some prices have no currency any more, without any error | A table to look things up in: what it is, whether it runs, what to write now. Silent changes first. An order for the move: tests around it, warnings, one part at a time. Mixins, legacy context, old ways to load data, and render props that become hooks |
| Custom Hooks, Render Props or Higher-Order Components (guide) | A karaoke bar's app shares a countdown between a singer's screen, the bar's screen and an old page made of classes | The same countdown in three ways. The questions: does it need an element, does the caller have to decide what is drawn, and who has to use it. Mostly the answer is a hook |

The dealer's prices are the `defaultProps` that a function no longer gets.

## What could go wrong for a learner

- A method that loses its `this` (Class Components, a mistake).
- Loading in `componentDidMount` only, so a changed prop is missed (Class Components, discover and a mistake).
- `componentDidMount` turned into an effect with an empty list, which carries the fault over (Class Components, a mistake).
- State read after a wait (Class Components, a mistake and a question).
- Rewriting everything at once (Class Components, a mistake; Reading Old React Code).
- Wrapping while rendering (Higher-Order Components, a mistake).
- Two wrappers that give the same prop (Higher-Order Components, discover and a mistake).
- A wrapper that keeps props for itself (Higher-Order Components, a mistake).
- Two files for each component, as a rule (Container and Presentational Components, a mistake).
- A “presentational” part that loads data after all (Container and Presentational Components, a mistake).
- No error, so nothing is broken (Reading Old React Code, discover and a mistake).
- `UNSAFE_` in front of the name taken for a repair (Reading Old React Code, a mistake).

## Paths

- **Working with Existing Code** opens, and is complete with four lessons, in the order Class Components, Higher-Order Components, Container and Presentational Components, Reading Old React Code. It is a new path, so nobody loses an achievement.
- Related lessons: Class Components with Effects, State Basics and Error Boundaries; Higher-Order Components with Custom Hooks, Render Props and Refs as Props; Container and Presentational Components with Layers and Data Access and Custom Hooks; Reading Old React Code with the three others and Refs as Props. The nearest of them link back.
- The guide links to Custom Hooks, Render Props and Higher-Order Components.

## Changes during the work

- **Class Components.** Its challenge has four faults in an old class. A repaired class passes it as well as a function does, because the checks look at what the ticket does. So the challenge proves that a learner can find and repair the faults, and the questions ask about the move to a function.
- Two repairs that do not work open the lesson: a hook in the class, and starting again after every update. Both errors are React's own, and are tested.
- The method names are too long for a table of three columns on a phone, so the lifecycle methods stand in a list.
- `getSnapshotBeforeUpdate` is left out. It is rare, and nothing in the lesson needs it.
- That hooks came in 2019 with React 16.8 is from documentation, as far as known.

- **Higher-Order Components.** Two wrappers give a prop with the same name, and the last one wins. TypeScript and React both say nothing, and a test shows it.
- Since React 19 a ref goes through a wrapper that is a function, because `ref` is a prop. A wrapper that is a class still keeps it. Many articles say that a ref never goes through, so the lesson corrects this.
- The React Compiler leaves the component inside a wrapper function alone. The lesson says so in one line of a table.
- One question shows a wrapper that is made while rendering, which ESLint reports. Its sample joined the list of samples that are wrong on purpose in `eslint.config.mjs`.

- **Container and Presentational Components.** A container that hands on two of three props loses the third without an error, also in TypeScript, because the list spreads the bin. A test shows it.
- “A presentational component has no state” is a third mistake. Both versions do the same, so the lesson says that the first only costs more code.
- The alias “Separation of Concerns” belongs to Layers and Data Access already, so it is left out here.
- That the author of the best-known article advises against the split since hooks came is from general knowledge. The article could not be opened.

- **Reading Old React Code.** Each line of its first three groups has a test. New facts: `defaultProps` are ignored on `memo` and `forwardRef` too, a `javascript:` address is replaced by one that throws, and TypeScript does not miss a required prop that a function has in its `defaultProps`.
- `use(Context)` worked in the `render` of a class in React 19.3.1, while `useContext` and `useState` threw. The lesson does not recommend it, and a question uses `useContext` instead.
- `offer-form-1.tsx` has an old method on purpose, so `react/no-deprecated` is off for this one file in `eslint.config.mjs`.
- That React 18.3 warns about what 19 removes, and that codemods exist, is from general knowledge of the documentation.

- **The guide.** Its title in the app is “Custom hook, render prop or higher-order component?”, like the other guides, which are questions. A render prop also works in a class, but its value stays in `render`; a wrapper gives it to every method. Both are tested.

## Left for later

- Plugin Architecture, Modular Frontend Architecture, Monorepos and Packages, and Micro-Frontends. They complete Scalable React Architecture, and with it the lesson map.
- The folder tree block, and `.css` files in the playground.

## Tasks

- [x] **1. Class Components**, with its visualization, playground and challenge
- [x] **2. Higher-Order Components**, with its visualization, playground and challenge
- [x] **3. Container and Presentational Components**
- [x] **4. Reading Old React Code**, with a test for each line of its table that says what React does
- [x] **5. The guide “Custom Hooks, Render Props or Higher-Order Components”**
- [ ] **6. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, and ADDING_A_LESSON when a new trap is found).
