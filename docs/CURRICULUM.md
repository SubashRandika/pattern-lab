# PatternLab: Curriculum

Status: **approved 2026-12-11**

## 1. From 71 names to 39 lessons

The master prompt lists 71 topics in seven categories. Many are the same subject in two places: Feature-Based Architecture is in D and G, and code splitting appears under four names. Teaching each name would produce thin, repetitive lessons.

Each subject therefore gets **one canonical lesson**. Other names become **aliases**, so searching "Flexible Compound Components" finds Compound Components. All 71 names are covered.

**Type key:** DP design pattern · CP React component pattern · API React API · ST state technique · PF performance practice · AR architecture approach

**Level key:** B beginner · I intermediate · A advanced · E expert

### A. Component Composition

| # | Lesson | Type | Level | Also covers |
| --- | --- | --- | --- | --- |
| 1 | **Compound Components** (first release) | CP | I | Flexible Compound Components, Compound Component Architecture |
| 2 | Children Composition | CP | B | |
| 3 | Slot Pattern | CP | I | |
| 4 | Polymorphic Components | CP | A | |
| 5 | Controlled and Uncontrolled Components | CP | B | Controlled Components, Uncontrolled Components |
| 6 | Headless Components | CP | A | |
| 7 | Composition over Configuration | DP | I | Listed in A and D |
| 8 | Component API Design | AR | A | Component Delegation |

### B. Component Communication

| # | Lesson | Type | Level | Also covers |
| --- | --- | --- | --- | --- |
| 9 | **Render Props** (first release) | CP | I | Function as Children |
| 10 | Higher-Order Components | CP | I | |
| 11 | Context Provider | CP | I | |
| 12 | Provider Composition | AR | A | Provider Composition Architecture, Application-Level Provider Architecture |
| 13 | Prop Getters | CP | A | |
| 14 | Dependency Injection | DP | A | Component Injection, Dependency Passing through Context, Dependency Injection through Context |

### C. State and Logic

| # | Lesson | Type | Level | Also covers |
| --- | --- | --- | --- | --- |
| 15 | Custom Hooks | CP | B | |
| 16 | **State Reducer** (first release) | CP | A | |
| 17 | Where State Lives | ST | B | State Colocation, Lifting State Up |
| 18 | Derived State | ST | B | |
| 19 | Reducers with useReducer | ST | I | |
| 20 | External Stores | ST | A | External Store Integration, useSyncExternalStore |
| 21 | Container and Presentational Components | CP | I | Separation of Concerns |
| 22 | Composing State Management | ST | A | State Management Composition |

### D. Application Architecture

| # | Lesson | Type | Level | Also covers |
| --- | --- | --- | --- | --- |
| 23 | Feature-Based Architecture | AR | A | Domain-Oriented Component Organization; listed in D and G |
| 24 | Component Library Architecture | AR | E | Shared Component Library Architecture, Reusable Component Architecture, Shared Component Libraries |
| 25 | Design System Architecture | AR | E | Listed in D and G |
| 26 | Modular Frontend Architecture | AR | E | Modular Component Architecture, Module Composition, Scalable Frontend Architecture |
| 27 | Error Boundaries | API | I | Error Boundary Composition, Error Boundary Strategies |
| 28 | Suspense Composition | API | A | Suspense-Based Loading |

### E. Advanced React

| # | Lesson | Type | Level | Also covers |
| --- | --- | --- | --- | --- |
| 29 | Imperative Handles | API | A | useImperativeHandle |
| 30 | Refs as Props | API | I | Ref Forwarding |
| 31 | Portals | API | I | |
| 32 | Code Splitting | PF | I | Lazy Component Loading, Dynamic Imports, Lazy Loading |
| 33 | Dynamic Component Composition | CP | A | |
| 34 | Server and Client Composition | AR | E | |

### F. Performance and Rendering

| # | Lesson | Type | Level | Also covers |
| --- | --- | --- | --- | --- |
| 35 | Memoization | PF | A | React.memo, useMemo, useCallback, Stable References |
| 36 | Avoiding Unnecessary Re-renders | PF | A | Rendering Optimization, Component Isolation |
| 37 | Efficient Context | PF | A | State Management Optimization |
| 38 | List Virtualization | PF | A | |

### G. Scalable Frontend

| # | Lesson | Type | Level | Also covers |
| --- | --- | --- | --- | --- |
| 39 | Micro-Frontend Integration | AR | E | Other G topics map to 14, 23–26 and 12 |

### Suggested additions

Important in current React but missing from the list: Effects and Synchronization, Concurrent Updates (`useTransition`, `useDeferredValue`), Optimistic Updates, Form Actions, The React Compiler, Effect Events, View Transitions and Activity. The APIs are confirmed exports of React 19.3.1.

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

Paths are data. Progress counts published lessons only, and a path with none published is marked "Planned".

| Path | Lessons in order |
| --- | --- |
| React Design Patterns Foundations | 2 → 5 → **1** → 15 → **9** |
| Component Composition Mastery | 2 → 7 → 3 → **1** → 4 → 6 → 8 |
| Advanced React Patterns | **1** → **9** → 13 → **16** → 6 |
| React State Architecture | 17 → 18 → 19 → **16** → 11 → 20 → 22 |
| Performance and Rendering | 36 → 35 → 37 → 32 → 38 |
| Scalable React Architecture | 23 → 12 → 14 → 24 → 25 → 26 → 39 |

## 5. Definition of done for a lesson

- All nine sections present, and the content schema passes
- A cast of up to six parts with their shapes, a one or two sentence pitch, and a picture
- Samples compile; visualization claims pass against real React
- Reference solution passes the challenge and the starter fails, in our tests and in a real browser
- Code in a question has no comment that gives the answer away
- At least 6 assessment questions in 4 or more formats, each explaining every wrong answer
- At least 3 hints, ordered from a nudge to nearly the answer
- References point to primary sources
