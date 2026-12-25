# PatternLab

**See the Pattern. Master the Craft.**

PatternLab teaches React patterns by showing them at work. Each lesson starts with a real problem, animates what React does, lets you change the code, and then checks that you can build it yourself.

It runs in your browser with no account and no server. Your progress stays on your computer.

## Run it

You need Node.js 22.22.2 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For the finished version, which is faster:

```bash
npm run build
npm start
```

## What is inside

| Screen | What you do there |
| --- | --- |
| Lab Overview | Continue where you stopped, see your progress and what to revise |
| Pattern Library | Search and filter the lessons, and compare approaches |
| Pattern Explorer | Learn a pattern in nine sections, with an animation and a code playground |
| Challenge Arena | Take assessments and coding challenges |
| Learning Paths | Follow lessons in a useful order |
| Mastery Tracker | See your level in each pattern and what the next one needs |

There are ninety-eight lessons. Ten of them make the path React Foundations: State Basics, How React Renders, Conditional Rendering, Events, Rules of React, Where State Lives, Derived State, Refs, Effects and Building Forms. Structuring State, Reducers with useReducer, Context Provider, Server State and Client State, Persisting State, External Stores, State Machines and Composing State Management continue with state, in the path React State Architecture. Keys and Identity, Measuring Performance, Code Splitting, Bundles and Assets, Avoiding Unnecessary Re-renders, Memoization, The React Compiler, Efficient Context, List Virtualization and Web Workers continue with rendering and performance, in the path Rendering and Performance. The others are about patterns: Children Composition, Composition over Configuration, Slot Pattern, Recursive Components, Compound Components, Polymorphic Components, Headless Components, Dynamic Component Composition and Component API Design make the path Component Composition Mastery. Custom Hooks, Removing Unnecessary Effects, Composing Hooks, Context Provider, Render Props, Prop Getters, State Reducer, Dependency Injection and Observer and Pub/Sub make the path Reusable Logic and Custom Hooks. Suspense, Error Boundaries, Actions, Cancelling Requests, Transitions, Deferred Values, Reading Resources with use, Optimistic Updates, Recovering from Failure, View Transitions, Activity and Coordinating Async UI make the path Async UI and Resilience. Events, Building Forms, Form Validation, Keyboard and Focus, Form Actions, Optimistic Updates and Dynamic and Multi-Step Forms make the path Forms and Interactive UI. Refs, Effects, Refs as Props, Portals, Browser APIs, Imperative Handles, Layout and Insertion Effects, Effect Events, Third-Party Widgets and Real-Time UI make the path Advanced React APIs. Testing Components, Testing Hooks, Context and Reducers, Testing Async UI, Visual and Accessibility Testing and Testing Strategy make the path Testing React. Rendering Strategies, Server and Client Components, The Server-Client Boundary, Fetching Data, Server Functions, Hydration and Streaming make the path Server and Client Rendering. Feature-Based Architecture, Layers and Data Access, Routes and App Shell, Provider Composition, Dependency Injection, Plugin Architecture, Modular Frontend Architecture, Monorepos and Packages and Micro-Frontends make the path Scalable React Architecture. Component Variants, Tokens and Theming, Slot Pattern, Keyboard and Focus, Polymorphic Components, Headless Components, Component API Design, Component Library Architecture and Design System Architecture make the path Component Libraries and Design Systems. Class Components, Higher-Order Components, Container and Presentational Components and Reading Old React Code make the path Working with Existing Code. Controlled and Uncontrolled Components is the rest. Conditional Rendering, Rules of React, Measuring Performance, Bundles and Assets, The React Compiler, Web Workers, Component API Design, Reading Resources with use, View Transitions, Activity, Server State and Client State, Composing State Management, Refs as Props, Layout and Insertion Effects, Effect Events, the five lessons on testing, the seven on server and client rendering, the three on folders, layers and routes, the three on modules, packages and micro-frontends, Provider Composition, Component Library Architecture, Design System Architecture, Container and Presentational Components and Reading Old React Code are shorter than the others. Twelve comparison guides help you choose: between compound components and configuration props, between useState and useReducer, between useTransition and useDeferredValue, between Suspense and conditional loading, between a context and an external store, between a state reducer and a state machine, between Server and Client Components, between memoization by hand and the React Compiler, between folders by feature and by layer, between controlled and uncontrolled components, between headless and pre-styled components, and between a custom hook, a render prop and a higher-order component.

## Commands

| Command | What it does |
| --- | --- |
| `npm run check` | Everything below, in order. Run it before you commit. Takes about 4 minutes. |
| `npm run typecheck` | Checks types |
| `npm run lint` | Checks style, and which folders may use which |
| `npm test` | Unit and component tests |
| `npm run build` | Builds the app, after checking every lesson |
| `npm run check:size` | Fails if a page loads more than 200 KB of JavaScript. Needs a build. |
| `npm run test:e2e` | Tests the built app in Microsoft Edge, which must be installed. Needs a build. |

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/content/` | The lessons and guides. Text, code samples, animations, questions and challenges. |
| `src/engines/` | The visualization player, the playground and the progress rules |
| `src/features/` | The screens |
| `src/components/` | Buttons, dialogs and other shared parts |
| `sandbox/` | The isolated page that runs learner code |
| `e2e/` | Browser tests |

## Documents

- [Adding a lesson or a guide](docs/ADDING_A_LESSON.md)
- [Architecture](docs/ARCHITECTURE.md): how it works, and how learner code is kept apart
- [Design system](docs/DESIGN_SYSTEM.md)
- [Decisions](docs/DECISIONS.md): why things are the way they are
- [Curriculum](docs/CURRICULUM.md): the 98 lessons, all published
- [Delivery](docs/DELIVERY.md): what is finished, test results and known limits

## Hosting it

Use `npm start`, or a host that supports Next.js. Any other host must send the security headers in `next.config.ts`.

Progress belongs to one browser and one address. To move it, use Export and Import in Settings.
