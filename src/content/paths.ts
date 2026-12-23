import type { LearningPath } from './schema'

export const paths: LearningPath[] = [
  {
    id: 'react-foundations', slug: 'react-foundations', title: 'React Foundations',
    summary: 'How a component remembers, renders, responds, and connects to the world outside. Everything else in React uses this.',
    prerequisites: ['JavaScript functions, arrays and objects', 'Components and props'],
    objectives: ['Give a component state, and find the right place for it', 'Say what React runs, and what changes on the screen', 'Respond to people, with the mouse and the keyboard', 'Connect to things outside React, and leave nothing behind', 'Build a form from the first field to the answer'],
    lessons: ['state-basics', 'how-react-renders', 'conditional-rendering', 'events', 'rules-of-react', 'where-state-lives', 'derived-state', 'refs', 'effects', 'building-forms'],
  },
  {
    id: 'react-design-patterns-foundations', slug: 'react-design-patterns-foundations', title: 'React Design Patterns Foundations',
    summary: 'The patterns that everything else builds on, from passing content to sharing behaviour.',
    prerequisites: ['Components and props', 'useState', 'useEffect'],
    objectives: ['Build components that other pages can use without changing them', 'Decide who looks after a value', 'Share behaviour with a hook, and know when a component does it better'],
    lessons: ['children-composition', 'controlled-uncontrolled', 'custom-hooks', 'compound-components', 'render-props'],
  },
  {
    id: 'component-composition-mastery', slug: 'component-composition-mastery', title: 'Component Composition Mastery',
    summary: 'Build components from small parts, so that new needs on a page do not become new props.',
    prerequisites: ['Components and props', 'useState', 'Lists with map'],
    objectives: ['Let the page decide what a component contains', 'Build each kind of a component from one general part, and know when a prop is enough', 'Keep the layout in one place, with named places that pages fill', 'Show data of any depth with one component', 'Share state between parts that each page arranges', 'Let the page choose the element, or the whole look, and keep the behaviour', 'Let data decide what is on a page, and survive what it does not know', 'Decide what a component shows, and change it without breaking pages'],
    lessons: ['children-composition', 'composition-over-configuration', 'slot-pattern', 'recursive-components', 'compound-components', 'polymorphic-components', 'headless-components', 'dynamic-composition', 'component-api-design'],
  },
  {
    id: 'reusable-logic-and-custom-hooks', slug: 'reusable-logic-and-custom-hooks', title: 'Reusable Logic and Custom Hooks',
    summary: 'Share behaviour between components: write hooks, combine them, keep effects for what needs them, and let pages adapt what you share.',
    prerequisites: ['Components and props', 'useState', 'useEffect'],
    objectives: ['Share behaviour with a hook, and keep effects for what is outside React', 'Build behaviour from small hooks that hand values to each other', 'Share values with a context, and rendering with a function', 'Let pages add their own props, and change what a hook decides'],
    lessons: ['custom-hooks', 'removing-effects', 'composing-hooks', 'context-provider', 'render-props', 'prop-getters', 'state-reducer'],
  },
  {
    id: 'advanced-react-patterns', slug: 'advanced-react-patterns', title: 'Advanced React Patterns',
    summary: 'Five ways to make components flexible, from sharing state to handing over control and leaving the looks to the page.',
    prerequisites: ['Components and props', 'useState', 'Writing a custom hook'],
    objectives: ['Choose the right kind of flexibility for a component', 'Let pages add their own props to elements that a hook controls', 'Hand over decisions and looks, and keep the behaviour', 'Build each pattern in TypeScript'],
    lessons: ['compound-components', 'render-props', 'prop-getters', 'state-reducer', 'headless-components'],
  },
  {
    id: 'react-state-architecture', slug: 'react-state-architecture', title: 'React State Architecture',
    summary: 'Where state lives, what shape it takes, who owns it, how long it lasts, and how a change reaches every component that needs it.',
    prerequisites: ['Components and props', 'useState'],
    objectives: ['Give each value one owner, and store no more than you need', 'Give state a shape in which changes are easy', 'Keep the rules of every change in one place', 'Share state with components far apart, and know what then runs', 'Tell your own state from a copy of the server’s, and keep one copy that every part shares', 'Keep state after the page closes, and survive old and broken saves', 'Let callers change how a hook updates its state', 'Read state that lives outside React, and run only the parts that need it'],
    lessons: ['where-state-lives', 'derived-state', 'structuring-state', 'reducers', 'context-provider', 'server-and-client-state', 'persisting-state', 'state-reducer', 'external-stores', 'state-machines', 'composing-state'],
  },
  {
    id: 'rendering-and-performance', slug: 'rendering-and-performance', title: 'Rendering and Performance',
    summary: 'What React runs and keeps, how to find out what is slow, how to download less, how to make it run less, and how to handle large lists and long work.',
    prerequisites: ['Components and props', 'useState', 'Lists with map'],
    objectives: ['Say which components run after a change, and why', 'Say when a component keeps its state, and choose keys that make it so', 'Measure before changing anything, and prove that a change helped', 'Download only what the first screen needs, and large parts only when they are wanted', 'Keep fast changes away from slow parts, and memoize only where a measurement shows it is needed', 'Know what the React Compiler does, share context so that a change runs only its readers, and draw only the rows in view', 'Move a long calculation off the main thread, and know when it is worth it'],
    lessons: ['how-react-renders', 'keys-and-identity', 'measuring-performance', 'code-splitting', 'bundles-and-assets', 'avoiding-re-renders', 'memoization', 'react-compiler', 'efficient-context', 'list-virtualization', 'web-workers'],
  },
  {
    id: 'async-ui-and-resilience', slug: 'async-ui-and-resilience', title: 'Async UI and Resilience',
    summary: 'Wait for data in a planned order, keep the page when a part fails, and send changes to the server without flags written by hand.',
    prerequisites: ['useState', 'useEffect', 'Forms'],
    objectives: ['Decide with Suspense boundaries what appears together while data loads', 'Keep a page on screen when one of its parts fails, and report the error', 'Run changes as actions, with a pending state, answers in order and errors that reach a boundary', 'Stop the requests that the page no longer waits for', 'Keep fields quick while slow parts follow, with transitions and deferred values', 'Read promises and contexts with use, and show changes at once while the server answers', 'Retry what can pass, and keep what the page has when a request fails', 'Animate changes with view transitions, and keep hidden parts ready with Activity', 'Plan how a whole screen loads, fails and changes'],
    lessons: ['suspense', 'error-boundaries', 'actions', 'cancelling-requests', 'transitions', 'deferred-values', 'reading-resources', 'optimistic-updates', 'recovering-from-failure', 'view-transitions', 'activity', 'coordinating-async-ui'],
  },
  {
    id: 'forms-and-interactive-ui', slug: 'forms-and-interactive-ui', title: 'Forms and Interactive UI',
    summary: 'From the first click to a form that checks, sends and answers, and a page that works as well with the keyboard as with the mouse.',
    prerequisites: ['Components and props', 'useState', 'Refs', 'Actions'],
    objectives: ['Respond to clicks and keys, and know which ones are meant for you', 'Build a form that people can fill in, send and correct', 'Check what was typed at the right moment, with one set of rules for the page and the server', 'Decide where the focus goes, and make a group of controls one stop of the Tab key', 'Say what a form is doing, and decide what is left in it afterwards', 'Show a change at once, and take it back when the server says no'],
    lessons: ['events', 'building-forms', 'form-validation', 'keyboard-and-focus', 'form-actions', 'optimistic-updates', 'multi-step-forms'],
  },
  {
    id: 'advanced-react-apis', slug: 'advanced-react-apis', title: 'Advanced React APIs',
    summary: 'The parts of React and the browser that reach past rendering: the elements React made, places outside the tree, and what the browser itself offers.',
    prerequisites: ['useState', 'Event handlers', 'Custom hooks'],
    objectives: ['Remember values without rendering, and reach the elements React made', 'Connect to things outside React, and leave nothing behind', 'Hand a ref through components, and give one element to two refs', 'Put a part where nothing cuts it off, and keep it working in both of its trees', 'Give each browser API the shape React needs'],
    lessons: ['refs', 'effects', 'refs-as-props', 'portals', 'browser-apis'],
  },
]
