# Phase 20: Ninth Batch of Lessons

**Goal:** Complete the path Component Composition Mastery with its four advanced lessons: Polymorphic Components, Headless Components, Dynamic Component Composition and Component API Design.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 to 19. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone, because a browser test loads it into the sandbox.

## Constraints

- Content only. No new dependency and no change to the app. Radix UI is already installed, and may appear in a sample that is not in the playground.
- Existing lessons, addresses and saved progress stay as they are.
- No example or mistake is taught twice. Already taught: passing on props and `disabled` (Composition over Configuration); a component as a slot, and `Link={NextLink}` (Slot Pattern); parts that share state through context, and accessible tabs (Compound Components); sharing behaviour with a hook (Custom Hooks); a component made while rendering (Children Composition, Keys and Identity); types that refuse a mixture of props (Controlled and Uncontrolled Components, Composition over Configuration); events in your own words (Events).
- Planned lessons are not named in any text. The nearest are Prop Getters, Plugin Architecture, Component Variants, Error Boundaries and Component Library Architecture.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own.
- A recap fits on one screen at 1280 by 760, and its sample is `recap.tsx`.
- Advanced React Patterns does not get Headless Components yet. The path also waits for Prop Getters, which comes before it, so learners who completed the path lose that once and not twice.

## The lessons

| Lesson | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Polymorphic Components | Full, advanced, situational | The `Button` of a concert hall’s ticket shop. Pages need its looks on a link, and try a click handler, a link around a button, and a prop for each element | The page chooses the element with `as`. `Button` adds its look and passes the rest on. When the choice changes, React makes a new element | A `Tag` for artists and dates that can be any element or component, and keeps its look, its ref and its address |
| Headless Components | Full, advanced, recommended | A finished city search, with looks for one product. The second product overrides the styles until they break, and then rebuilds it from `div`s, without a keyboard | One key press goes to `Combobox`, which moves `active`. The parts say what is so, and the page decides how it looks | Take the looks out of a colour picker for shoes, and leave the behaviour in |
| Dynamic Component Composition | Full, advanced, recommended | A museum’s editors build pages from blocks. The `switch` that draws them is in three places, and a new kind is missing in one of them | The data names a kind, the registry gives the component, and React runs it. An unknown kind gets a fallback, and the rest of the page goes on | A dashboard whose widgets come from saved settings, with kinds that nobody knows |
| Component API Design | Short, advanced, recommended | A `MoneyField` that three teams use. Each one hits a wall that the author did not see | None | None, so it ends at Proficient |

## What could go wrong for a learner

Each line is a claim or a check in the lesson that owns it:

- The element changes while somebody is typing in it (Polymorphic Components).
- A look that promises a button, on an element that the keyboard cannot reach (Polymorphic Components).
- The list gets shorter while the last option is active, and Enter chooses nothing (Headless Components).
- Data that names a kind such as `constructor`, which every object has (Dynamic Component Composition).
- Data that is spread into props, and brings `dangerouslySetInnerHTML` with it (Dynamic Component Composition).

## Tasks

- [x] **1. Polymorphic Components**
- [x] **2. Headless Components**
- [x] **3. Dynamic Component Composition**
- [x] **4. Component API Design**
- [x] **5. Finish.** The path, related lessons, every new screen looked at in both themes and at phone width, `npm run check`, documents.
