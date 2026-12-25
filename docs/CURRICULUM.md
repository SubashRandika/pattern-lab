# PatternLab: Curriculum

Status: **approved 2026-12-12**. Sections 2 and 3 have not changed since their approval on 2026-12-11.

The rules for the curriculum are in [CLAUDE.md](../CLAUDE.md), section 6. This document holds the lessons themselves.

## 1. The lesson map

The master prompt and its curriculum update name about 350 topics. Many are the same subject under another name: compound components alone appear under eight. Teaching each name would produce thin, repetitive lessons.

Each subject therefore gets **one lesson** (D-10). Its other names become **aliases**, so searching "Windowing" finds List Virtualization. Names that only repeat a lesson's title are left out of the tables.

That makes **98 lessons**: 60 full and 38 short. 14 are for beginners, 34 intermediate, 41 advanced and 9 expert. Lessons in **bold** are published. Since Phase 41, all 98 are.

**Checked 2026-12-12** against everything that the installed React 19.3.1 and React DOM export, and against the documentation that comes with Next.js 16.5.1. No lesson was missing, and 14 rows gained names. react.dev could not be opened during this check, so read the matching page there before writing a lesson (CLAUDE.md section 6.6). These exports need no lesson: `createElement`, `isValidElement`, `Fragment`, `createRoot` and `captureOwnerStack`.

**Type key:** DP design pattern · CP component pattern · LR logic reuse pattern · ST state technique · API React API · RT rendering technique · PF performance practice · AR architecture · EP engineering practice

### Composition

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Children Composition** | CP | Beginner | Full | Component Wrapping |
| **Controlled and Uncontrolled Components** | CP | Beginner | Full | Controlled Components, Uncontrolled Components, Controlled State, Uncontrolled State, State Initializer |
| **Compound Components** | CP | Intermediate | Full | Flexible Compound Components, Compound Components with Context, Controlled Compound Components, Uncontrolled Compound Components, Compound Component Architecture, Compound Component Libraries |
| **Slot Pattern** | CP | Intermediate | Full | Slot-Based Composition, Component Substitution |
| **Composition over Configuration** | DP | Intermediate | Full | Component Extension, Declarative Component APIs |
| **Recursive Components** | CP | Intermediate | Full |  |
| **Polymorphic Components** | CP | Advanced | Full | Polymorphic Component APIs |
| **Headless Components** | CP | Advanced | Full | Headless UI Architecture, Reusable Interaction Primitives |
| **Dynamic Component Composition** | CP | Advanced | Full | Component Factories |
| **Component API Design** | AR | Advanced | Short | Component Delegation, Component Contracts, Component Extensibility |

### Communication and logic reuse

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Custom Hooks** | LR | Beginner | Full | Logic Encapsulation, State Management through Custom Hooks, `useDebugValue` |
| **Composing Hooks** | LR | Intermediate | Full | Custom Hook Composition, Behavior Composition |
| **Context Provider** | CP | Intermediate | Full | Provider Pattern, Sharing State through Context, `useContext`, `createContext` |
| **Render Props** | CP | Intermediate | Full | Function as Children |
| **Higher-Order Components** (legacy) | LR | Intermediate | Full | HOCs |
| **Container and Presentational Components** (legacy) | CP | Intermediate | Short | Container and Presentational Architecture, Controller Components |
| **Prop Getters** | CP | Advanced | Full | Prop Getters with State Management |
| **Dependency Injection** | DP | Advanced | Full | Dependency Injection through Context, Dependency Passing through Context, Component Injection |
| **Provider Composition** | AR | Advanced | Short | Provider Architecture, Provider Composition Architecture, Application-Level Provider Architecture |
| **Observer and Pub/Sub** | DP | Advanced | Full | Observer Pattern in React Integrations, Observer Pattern Integrations, Pub/Sub Integrations, Subscription-Based Component Communication, Event-Driven UI Architecture, Cross-Boundary Communication |

### State

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **State Basics** | ST | Beginner | Full | `useState`, Local Component State, State Initialization, Immutable State Updates |
| **Where State Lives** | ST | Beginner | Full | State Colocation, Lifting State Up, State Ownership |
| **Derived State** | ST | Beginner | Full | State Synchronization |
| **Structuring State** | ST | Intermediate | Full | State Normalization, State Partitioning |
| **Reducers with `useReducer`** | ST | Intermediate | Full | `useReducer`, Reducer Composition |
| **Server State and Client State** | ST | Intermediate | Short | Shared State versus Server State, Server State and Client State Separation, Server and Client State Boundaries, Data Fetching Libraries |
| **Persisting State** | ST | Intermediate | Full | State Persistence and Rehydration |
| **State Reducer** | CP | Advanced | Full | Inversion of Control |
| **State Machines** | ST | Advanced | Full | Finite State Machines, Statecharts, State Transition Modeling |
| **External Stores** | ST | Advanced | Full | `useSyncExternalStore`, External Store Integration, Subscription-Based State, Selective Subscription, External Store Subscription Behavior, External Store Subscription Optimization, External Store Adapters |
| **Composing State Management** | ST | Advanced | Short | State Management Composition, Context + Reducer, State Management Architecture, Shared State Across Application Modules |

### Hooks and React APIs

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Rules of React** | EP | Beginner | Short | `<StrictMode>`, Render Purity |
| **Refs** | API | Beginner | Full | `useRef`, Ref Lifecycle, `createRef`, `flushSync` |
| **Effects** | API | Beginner | Full | `useEffect`, Effect Lifecycle, Effect Cleanup, Subscription Cleanup, Memory Leak Prevention |
| **Removing Unnecessary Effects** | API | Intermediate | Full | Avoiding Unnecessary Effects |
| **Refs as Props** | API | Intermediate | Short | Ref Forwarding, Legacy Ref APIs |
| **Portals** | API | Intermediate | Full | Portal-Based UI Architecture, `createPortal` |
| **Imperative Handles** | API | Advanced | Full | `useImperativeHandle`, Imperative Interaction through Refs |
| **Layout and Insertion Effects** | API | Advanced | Short | `useLayoutEffect`, `useInsertionEffect` |
| **Effect Events** | API | Advanced | Short | `useEffectEvent` |
| **Activity** | API | Advanced | Short |  |
| **View Transitions** | API | Advanced | Short | `<ViewTransition>`, `addTransitionType` |

### Async UI and resilience

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Suspense** | RT | Intermediate | Full | Suspense Boundaries, Nested Suspense Boundaries, Suspense Composition, Suspense-Based Loading, Suspense Rendering Behavior |
| **Error Boundaries** | API | Intermediate | Full | Error Boundary Composition, Error Boundary Strategies, Nested Error Boundaries, Error Boundary Behavior, Error Handling with Error Boundaries, Route-Level Error Handling, Error Handling Architecture |
| **Actions** | API | Intermediate | Full | Async Actions, `useActionState`, Pending UI States, Async UI State Management |
| **Cancelling Requests** | ST | Intermediate | Full | Request Cancellation |
| **Optimistic Updates** | ST | Advanced | Full | `useOptimistic`, Optimistic UI, Optimistic State Updates, Optimistic Form Submission |
| **Transitions** | RT | Advanced | Full | `useTransition`, `startTransition`, Concurrent Rendering Concepts, Transition-Based UI Optimization |
| **Deferred Values** | RT | Advanced | Full | `useDeferredValue`, Deferred Rendering |
| **Reading Resources with `use`** | API | Advanced | Short | `use(Promise)`, `use(Context)` |
| **Recovering from Failure** | CP | Advanced | Full | Retry and Recovery Patterns, Fallback UI Design, Async Error Handling, Resource Loading and Failure States, Resilient Component Composition, Graceful Degradation |
| **Coordinating Async UI** | RT | Expert | Full | Coordinating Asynchronous UI Updates, Suspense and Error Boundary Coordination, Lazy Loading and Suspense Composition |

### Server and client rendering

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Rendering Strategies** | RT | Intermediate | Short | Client-Side Rendering (CSR), Server-Side Rendering (SSR), Static Site Generation (SSG), Incremental Static Regeneration (ISR), Hybrid Rendering, Server and Client Rendering Trade-offs, Partial Prerendering (Next.js) |
| **Server and Client Components** | AR | Advanced | Short | React Server Components, React Client Components, Server and Client Component Composition, `"use client"`, RSC Payload |
| **The Server-Client Boundary** | AR | Advanced | Short | Server-to-Client Component Boundaries, Serialization and Data Passing Boundaries, Code and Data Placement Decisions |
| **Server Functions** | API | Advanced | Short | Server Actions, `"use server"`, Client-to-Server Integration, Progressive Enhancement |
| **Fetching Data** | RT | Advanced | Short | Data Fetching and Component Composition, Suspense-Based Data Loading, `cache`, `cacheSignal`, Caching and Revalidation, `"use cache"` (Next.js) |
| **Hydration** | RT | Advanced | Short | Hydration Behavior, Selective Hydration, Partial and Selective Hydration, `hydrateRoot` |
| **Streaming** | RT | Expert | Short | Streaming Rendering, Streaming Server Rendering, `renderToReadableStream`, `prerender`, `resume` |

### Rendering and performance

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **How React Renders** | RT | Beginner | Full | Render and Commit Phases, Component Re-rendering, Parent and Child Render Behavior, Component Mounting and Unmounting |
| **Conditional Rendering** | RT | Beginner | Short |  |
| **Keys and Identity** | RT | Intermediate | Full | Reconciliation, Component Identity, Keys and List Reconciliation, State Preservation, State Reset through Keys, State Reset, Component State and Identity |
| **Measuring Performance** | PF | Intermediate | Short | `<Profiler>`, Profiling and Performance Measurement |
| **Code Splitting** | PF | Intermediate | Full | `React.lazy`, Lazy Loading, Lazy Component Loading, Lazy Route Loading, Dynamic Imports, Dynamic Module Loading |
| **Bundles and Assets** | PF | Intermediate | Short | Bundle Optimization, Image and Asset Optimization, Resource and metadata APIs, Reducing Unnecessary Client-Side JavaScript, `preload`, `preconnect`, `preinit` |
| **Avoiding Unnecessary Re-renders** | PF | Advanced | Full | Rendering Optimization, Component Isolation, Rendering Isolation, State Colocation for Performance, State Splitting, Efficient Component Composition |
| **Memoization** | PF | Advanced | Full | `React.memo`, `useMemo`, `useCallback`, Stable References, Expensive Computation Optimization, Manual memoization before the compiler |
| **The React Compiler** | PF | Advanced | Short | Automatic memoization, Compiler configuration, Compiler limitations, Existing code and the compiler |
| **Efficient Context** | PF | Advanced | Full | Efficient Context Usage, State Management Optimization, Context Splitting, Selective Context Subscription, Context-Driven Re-rendering |
| **List Virtualization** | PF | Advanced | Full | Windowing, Virtualized Complex Interfaces, Large-Scale Data-Driven Component Architecture |
| **Web Workers** | PF | Expert | Short | Worker-Based Computation Integration |

### Forms and interaction

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Events** | API | Beginner | Full | Event Propagation, Event Delegation, Reusable Event Handling |
| **Building Forms** | ST | Beginner | Full | Controlled Forms, Uncontrolled Forms, Form State Management |
| **Form Validation** | ST | Intermediate | Full | Form Validation Architecture, Field-Level Validation, Cross-Field Validation, Error and Success State Management |
| **Form Actions** | API | Intermediate | Full | `useFormStatus`, React DOM form APIs, Pending Form States, `requestFormReset` |
| **Keyboard and Focus** | EP | Intermediate | Full | Keyboard Interaction Patterns, Focus Management, Accessible Interaction Patterns, Accessible Component Architecture, `useId` |
| **Dynamic and Multi-Step Forms** | CP | Advanced | Full | Dynamic Forms, Multi-Step Forms, Form Composition, Compound Form Components |

### Architecture and integration

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Browser APIs** | LR | Intermediate | Full | Browser API Integration |
| **Feature-Based Architecture** | AR | Advanced | Short | Domain-Oriented Component Organization, Domain-Driven Frontend Organization, Feature Module Composition |
| **Layers and Data Access** | AR | Advanced | Short | Layered Architecture, API and Data Access Layer Separation, Service Layer Architecture |
| **Routes and App Shell** | AR | Advanced | Short | Route-Based Architecture, Application Shell Architecture |
| **Third-Party Widgets** | AR | Advanced | Full | Third-Party Widget Integration, Imperative API Integration |
| **Real-Time UI** | ST | Advanced | Full | Real-Time UI Updates, WebSocket Integration |
| **Plugin Architecture** | AR | Expert | Full | Dynamic Plugin Systems, Runtime Component Registration |
| **Modular Frontend Architecture** | AR | Expert | Short | Modular Component Architecture, Modular React Architecture, Module Composition, Scalable Frontend Architecture |
| **Monorepos and Packages** | AR | Expert | Short | Monorepo Architecture, Package-Based Frontend Architecture, Shared Component Packages |
| **Micro-Frontends** | AR | Expert | Short | Micro-Frontend Integration, Micro-Frontend Architecture, Module Federation Concepts |

### Component libraries and design systems

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Component Variants** | CP | Intermediate | Full |  |
| **Tokens and Theming** | AR | Intermediate | Full | Design Tokens, Theme Provider Architecture, Theming and Dynamic Themes |
| **Component Library Architecture** | AR | Expert | Short | Shared Component Library Architecture, Reusable Component Architecture, Advanced React Library Design, API Compatibility, Component Versioning |
| **Design System Architecture** | AR | Expert | Short | Design System Governance, Component Documentation Architecture, Storybook-Based Component Development |

### Testing

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Testing Components** | EP | Beginner | Short | Component Testing, Testing Library Queries and User-Centric Testing, Testing User Interactions, Component Test Isolation, Testable Component Architecture, `act` |
| **Testing Hooks, Context and Reducers** | EP | Intermediate | Short | Testing Custom Hooks, Testing Context Providers, Testing Reducers, Testing State Transitions |
| **Testing Async UI** | EP | Advanced | Short | Testing Asynchronous Components, Testing Suspense Boundaries, Testing Error Boundaries, Mocking Network Requests |
| **Visual and Accessibility Testing** | EP | Advanced | Short | Visual Regression Testing, Testing Accessibility, Storybook Interaction Testing |
| **Testing Strategy** | EP | Advanced | Short | Integration Testing, End-to-End Testing, Frontend Testing Architecture, Contract Testing for Component APIs, Test Data Factories |

### Legacy React

| Lesson | Type | Level | Format | Also covers |
| --- | --- | --- | --- | --- |
| **Class Components** (legacy) | API | Intermediate | Full | Lifecycle Methods, Migration from class components to function components, `PureComponent` |
| **Reading Old React Code** (legacy) | API | Intermediate | Short | Mixins, Legacy Context API, Legacy React DOM rendering APIs, Older data-fetching and component-loading approaches, Migration from HOCs and Render Props to Custom Hooks, `useFormState` |

## 2. Teaching corrections

Places where common tutorials are out of date. Lessons follow the right-hand column.

| Topic | Often taught | What we teach |
| --- | --- | --- |
| Compound Components | `React.Children.map` with `cloneElement` | Context. `cloneElement` appears as a mistake: it breaks when a child is wrapped. |
| Context | `<Ctx.Provider>` and `useContext` only | `<Ctx>` as the provider, with the older form noted |
| Ref Forwarding | `forwardRef` everywhere | `ref` as an ordinary prop; `forwardRef` for older code |
| Memoization | Hand-written by default | When it helps, and how the React Compiler changes the answer |
| Container/Presentational, HOCs | Best practice | Historical context. Hooks replaced most uses. |
| State Reducer | "The reducer runs on dispatch" | In our test it ran **during the next render**, after dispatch had returned |
| Images in Next.js | `priority` on the main image | `loading="eager"` and `fetchPriority="high"`. `priority` is deprecated since Next.js 16 |
| `<title>` in components | React keeps the last one | React DOM 19 moves every one into the `<head>` and keeps them all. Render one per page |

## 3. First-release lessons

Every lesson has the nine sections from master prompt §5.1.

### 3.1 Compound Components (intermediate, about 45 min)

Prerequisites: children, `useState`, basic context.

- **Objectives:** spot a component that has outgrown its props; share state implicitly with context; type the context safely and fail helpfully when misused.
- **Discover:** a `<Tabs items renderLabel iconPosition badgeFor disabledIds …/>` component. Each new request adds a prop, until one cannot be expressed at all.
- **Visual experiment:** component tree. A click travels to context, and the consumers re-render while the layout between them does not.
- **Verified behaviour:** clicking a tab re-renders `Tabs, Tab a, Tab b, Panel a, Panel b`. `App` and `List` do **not** re-render.
- **Implementation:** props-heavy → `cloneElement` (fragile) → context → typed with a guard hook → accessible with arrow keys.
- **Challenge:** turn a rigid `Accordion` into compound components. Checks cover toggling, independent instances, a wrapped child, `aria-expanded`, and a clear error when used outside the parent.

### 3.2 Render Props (intermediate, about 40 min)

Prerequisites: functions as props, custom hooks helpful.

- **Objectives:** pass behaviour out and rendering in; recognise function-as-children as the same idea; choose correctly between a render prop and a hook.
- **Discover:** three lists share loading, empty and error logic but look different, and have been copy-pasted.
- **Visual experiment:** execution trace. State lives in the provider, the function is called with it, and the returned elements come back.
- **Verified behaviour:** a state change in the provider re-renders `Data` and calls the function. The **owner that wrote the function does not re-render**.
- **Implementation:** render prop → children function → generic TypeScript → the custom hook, which is usually better → a virtual list, where a render prop is still right.
- **Honest trade-off:** hooks replaced most uses. Render props still win when the component must control *where* or *how often* something renders, as in virtual lists.
- **Challenge:** fix a broken `<DataList>`. Checks cover each state, calling the function only with items, typing that survives a parent re-render, and late answers. Generic types are asked for but cannot be checked by running code.

### 3.3 State Reducer (advanced, about 50 min)

Prerequisites: `useReducer`, custom hooks.

- **Objectives:** explain inversion of control; let consumers change state transitions without forking; design a typed action contract.
- **Discover:** a `useToggle` hook accumulates `maxClicks`, `onBeforeToggle` and `disableWhen` flags, one per customer.
- **Visual experiment:** state machine. A proposed change passes through the consumer's reducer, which accepts or overrides it.
- **Verified behaviour:** after a dispatch the order is `component renders → consumer reducer → default reducer`.
- **Implementation:** one reducer → a reducer the caller can replace → typed actions → proposals with `changes` → a dropdown that stays open for several choices.
- **Challenge:** add a state reducer to a `useQuantity` hook for a shop basket. Checks cover default behaviour, purity, two changes in one click, refusing and changing a result, the state the rule receives, and a rule that changes. (The dropdown example became the real-world implementation, so the challenge practises the idea on something new.)

## 4. Learning paths

Paths are data. Progress counts published lessons only, and a path with none published is marked "Planned". Every lesson is in at least one path, and no path goes back to an easier level.

| Path | Lessons in order |
| --- | --- |
| React Foundations | **State Basics** → **How React Renders** → **Conditional Rendering** → **Events** → **Rules of React** → **Where State Lives** → **Derived State** → **Refs** → **Effects** → **Building Forms** |
| React Design Patterns Foundations | **Children Composition** → **Controlled and Uncontrolled Components** → **Custom Hooks** → **Compound Components** → **Render Props** |
| Component Composition Mastery | **Children Composition** → **Composition over Configuration** → **Slot Pattern** → **Recursive Components** → **Compound Components** → **Polymorphic Components** → **Headless Components** → **Dynamic Component Composition** → **Component API Design** |
| Reusable Logic and Custom Hooks | **Custom Hooks** → **Removing Unnecessary Effects** → **Composing Hooks** → **Context Provider** → **Render Props** → **Prop Getters** → **State Reducer** → **Dependency Injection** → **Observer and Pub/Sub** |
| Advanced React Patterns | **Compound Components** → **Render Props** → **Prop Getters** → **State Reducer** → **Headless Components** |
| React State Architecture | **Where State Lives** → **Derived State** → **Structuring State** → **Reducers with `useReducer`** → **Context Provider** → **Server State and Client State** → **Persisting State** → **State Reducer** → **External Stores** → **State Machines** → **Composing State Management** |
| Rendering and Performance | **How React Renders** → **Keys and Identity** → **Measuring Performance** → **Code Splitting** → **Bundles and Assets** → **Avoiding Unnecessary Re-renders** → **Memoization** → **The React Compiler** → **Efficient Context** → **List Virtualization** → **Web Workers** |
| Async UI and Resilience | **Suspense** → **Error Boundaries** → **Actions** → **Cancelling Requests** → **Transitions** → **Deferred Values** → **Reading Resources with `use`** → **Optimistic Updates** → **Recovering from Failure** → **View Transitions** → **Activity** → **Coordinating Async UI** |
| Forms and Interactive UI | **Events** → **Building Forms** → **Form Validation** → **Keyboard and Focus** → **Form Actions** → **Optimistic Updates** → **Dynamic and Multi-Step Forms** |
| Advanced React APIs | **Refs** → **Effects** → **Refs as Props** → **Portals** → **Browser APIs** → **Imperative Handles** → **Layout and Insertion Effects** → **Effect Events** → **Third-Party Widgets** → **Real-Time UI** |
| Server and Client Rendering | **Rendering Strategies** → **Server and Client Components** → **The Server-Client Boundary** → **Fetching Data** → **Server Functions** → **Hydration** → **Streaming** |
| Component Libraries and Design Systems | **Component Variants** → **Tokens and Theming** → **Slot Pattern** → **Keyboard and Focus** → **Polymorphic Components** → **Headless Components** → **Component API Design** → **Component Library Architecture** → **Design System Architecture** |
| Scalable React Architecture | **Feature-Based Architecture** → **Layers and Data Access** → **Routes and App Shell** → **Provider Composition** → **Dependency Injection** → **Plugin Architecture** → **Modular Frontend Architecture** → **Monorepos and Packages** → **Micro-Frontends** |
| Testing React | **Testing Components** → **Testing Hooks, Context and Reducers** → **Testing Async UI** → **Visual and Accessibility Testing** → **Testing Strategy** |
| Working with Existing Code | **Class Components** → **Higher-Order Components** → **Container and Presentational Components** → **Reading Old React Code** |

React Foundations, React Design Patterns Foundations, Rendering and Performance (D-69, D-71, D-73), Component Composition Mastery (D-75, D-78), Advanced React Patterns (D-81), Async UI and Resilience (D-84, D-86, D-88, D-90), React State Architecture (D-67, D-94, D-96), Forms and Interactive UI (D-92, D-96), Server and Client Rendering (D-106), Advanced React APIs (D-98, D-106, D-108), Testing React (D-100, D-110), Reusable Logic and Custom Hooks (D-81, D-114), Component Libraries and Design Systems (D-116, D-118), Working with Existing Code (D-120) and Scalable React Architecture (D-112, D-114, D-122) are complete, and so are all fifteen paths. Adding a lesson to a path makes it unfinished again for learners who completed it (see the known issues in [PROGRESS.md](PROGRESS.md#known-issues)).

## 5. Definition of done for a lesson

- Every section its format needs is present, and the content schema passes. A short lesson has sections 1, 2, 4, 7 and 8, and any others that teach something.
- A recap that fits on one screen
- Every API checked against the installed React and Next.js, with the date of the check
- A cast of up to six parts with their shapes, a one or two sentence pitch, and a picture
- Samples compile; visualization claims pass against real React, when the lesson has a visualization
- Reference solution passes the challenge and the starter fails, in our tests and in a real browser, when the lesson has a challenge
- Code in a question has no comment that gives the answer away
- At least 6 assessment questions in 4 or more formats, each explaining every wrong answer
- At least 3 hints, ordered from a nudge to nearly the answer
- References point to primary sources

## 6. Comparison guides

Guides in **bold** are published.

| Guide | Lessons it compares |
| --- | --- |
| **Custom Hooks, Render Props or Higher-Order Components** | **Custom Hooks**, **Render Props**, **Higher-Order Components** |
| **Compound Components or configuration props** | **Compound Components**, **Composition over Configuration** |
| **Controlled or uncontrolled components** | **Controlled and Uncontrolled Components**, **Building Forms** |
| **`useState` or `useReducer`** | **State Basics**, **Reducers with `useReducer`** |
| **State Reducer or state machine** | **State Reducer**, **State Machines** |
| **Context or an external store** | **Context Provider**, **Efficient Context**, **External Stores** |
| **`useTransition` or `useDeferredValue`** | **Transitions**, **Deferred Values** |
| **Suspense or conditional loading** | **Suspense**, **Conditional Rendering** |
| **Manual memoization or the React Compiler** | **Memoization**, **The React Compiler** |
| **Server or Client Components** | **Server and Client Components**, **The Server-Client Boundary** |
| **Headless or pre-styled components** | **Headless Components**, **Component Library Architecture** |
| **Feature-based or layered architecture** | **Feature-Based Architecture**, **Layers and Data Access** |

Composition or inheritance is answered in Composition over Configuration, and local or server state in Server State and Client State. Neither needs a guide of its own.

## 7. What to write next

| Batch | Lessons | What it gives |
| --- | --- | --- |
| Trial, in Phase 11 | Rules of React, and the guide "Compound Components or configuration props" | Done: proves the short lesson and the guide |
| 1, in Phase 12 | Children Composition, Controlled and Uncontrolled Components, Custom Hooks | Done: completes React Design Patterns Foundations |
| 2, in Phase 13 | State Basics, How React Renders, Conditional Rendering, Events | Done: the first half of React Foundations |
| 3, in Phase 14 | Where State Lives, Derived State, Refs, Effects, Building Forms | Done: completes React Foundations |
| 4, in Phase 15 | Structuring State, Reducers with `useReducer`, Context Provider, and the guide “`useState` or `useReducer`” | Done: opens React State Architecture with six lessons |
| 5, in Phase 16 | Keys and Identity, Measuring Performance, Code Splitting | Done: opens Rendering and Performance with four lessons |
| 6, in Phase 17 | Bundles and Assets, Avoiding Unnecessary Re-renders, Memoization | Done: Rendering and Performance has seven lessons |
| 7, in Phase 18 | The React Compiler, Efficient Context, List Virtualization, Web Workers | Done: completes Rendering and Performance |
| 8, in Phase 19 | Composition over Configuration, Slot Pattern, Recursive Components | Done: opens Component Composition Mastery with five lessons |
| 9, in Phase 20 | Polymorphic Components, Headless Components, Dynamic Component Composition, Component API Design | Done: completes Component Composition Mastery |
| 10, in Phase 21 | Removing Unnecessary Effects, Composing Hooks, Prop Getters | Done: opens Reusable Logic and Custom Hooks with seven lessons, and completes Advanced React Patterns |
| 11, in Phase 22 | Suspense, Error Boundaries, Actions | Done: opens Async UI and Resilience with three lessons |
| 12, in Phase 23 | Cancelling Requests, Transitions, Deferred Values, and the guide `useTransition` or `useDeferredValue` | Done: Async UI and Resilience has six lessons |
| 13, in Phase 24 | Reading Resources with `use`, Optimistic Updates, Recovering from Failure, and the guide “Suspense or conditional loading” | Done: Async UI and Resilience has nine lessons |
| 14, in Phase 25 | View Transitions, Activity, Coordinating Async UI | Done: completes Async UI and Resilience |
| 15, in Phase 26 | Form Validation, Keyboard and Focus, Form Actions | Done: opens Forms and Interactive UI with six lessons |
| 16, in Phase 27 | Server State and Client State, Persisting State, External Stores, and the guide “Context or an external store” | Done: React State Architecture has nine of its eleven lessons |
| 17, in Phase 28 | State Machines, Composing State Management, Dynamic and Multi-Step Forms, and the guide “State Reducer or state machine” | Done: completes React State Architecture and Forms and Interactive UI |
| 18, in Phase 29 | Refs as Props, Portals, Browser APIs | Done: opens Advanced React APIs with five of its ten lessons |
| 19, in Phase 30 | Testing Components, Testing Hooks, Context and Reducers, Testing Async UI | Done: opens Testing React with three of its five lessons. Every lesson for beginners is published |
| 20, in Phase 31 | Rendering Strategies, Server and Client Components, The Server-Client Boundary | Done: opens Server and Client Rendering with three of its seven lessons. Every path but three now has lessons |
| 21, in Phase 32 | Fetching Data, Server Functions, Hydration | Done: Server and Client Rendering has six of its seven lessons |
| 22, in Phase 33 | Streaming, Imperative Handles, Layout and Insertion Effects, and the guide “Server or Client Components” | Done: Server and Client Rendering is complete with seven lessons. Advanced React APIs has seven of its ten |
| 23, in Phase 34 | Effect Events, Third-Party Widgets, Real-Time UI | Done: Advanced React APIs is complete with ten lessons |
| 24, in Phase 35 | Visual and Accessibility Testing, Testing Strategy, and the guide “Manual memoization or the React Compiler” | Done: Testing React is complete with five lessons |
| 25, in Phase 36 | Feature-Based Architecture, Layers and Data Access, Routes and App Shell, and the guide “Feature-based or layered architecture” | Done: opens Scalable React Architecture with three of its nine lessons |
| 26, in Phase 37 | Provider Composition, Dependency Injection, Observer and Pub/Sub | Done: Reusable Logic and Custom Hooks is complete with nine lessons. Scalable React Architecture has five of its nine |
| 27, in Phase 38 | Component Variants, Tokens and Theming, and the guide “Controlled or uncontrolled components” | Done: opens Component Libraries and Design Systems with seven of its nine lessons. Every path but Working with Existing Code now has lessons |
| 28, in Phase 39 | Component Library Architecture, Design System Architecture, and the guide “Headless or pre-styled components” | Done: Component Libraries and Design Systems is complete with nine lessons |
| 29, in Phase 40 | Class Components, Higher-Order Components, Container and Presentational Components, Reading Old React Code, and the guide “Custom Hooks, Render Props or Higher-Order Components” | Done: opens and completes Working with Existing Code. Every path now has lessons, and all twelve guides are published |
| 30, in Phase 41 | Plugin Architecture, Modular Frontend Architecture, Monorepos and Packages, Micro-Frontends | Done: Scalable React Architecture is complete with nine lessons, and with it this map |

Every lesson, guide and path of this map is published. A new topic is researched and added to the map first, as CLAUDE.md sections 6.1 and 6.6 say. What learners do with the lessons should decide what comes next: see the [next actions](PROGRESS.md#next-actions).
