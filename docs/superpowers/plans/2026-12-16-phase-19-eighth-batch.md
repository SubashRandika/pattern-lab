# Phase 19: Eighth Batch of Lessons

**Goal:** Open the path Component Composition Mastery with Composition over Configuration, Slot Pattern and Recursive Components. With Children Composition and Compound Components, it opens with five of its nine lessons.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 to 18. One lesson after another, with tests of every claim and a commit for each. Each wrong challenge solution stands alone, because a browser test loads it into the sandbox.

## Constraints

- Content only. No new dependency and no change to the app.
- Existing lessons, addresses, paths and saved progress stay as they are. The guide “Compound Components or configuration props?” gets a link to the lesson on configuration.
- No example or mistake is taught twice. Already taught: `children`, a second gap, and reading `children` as data (Children Composition); parts that share state, and looking for parts by type (Compound Components); a function as a slot (Render Props); slots that keep slow parts still (Avoiding Unnecessary Re-renders); a tree of comments stored flat (Structuring State).
- Four lessons of the path stay planned, and no text names them: Polymorphic Components, Headless Components, Dynamic Component Composition, Component API Design.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own.
- A recap fits on one screen at 1280 by 760, and its sample is `recap.tsx`.

## The lessons

| Lesson | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Composition over Configuration | Full, intermediate | One `Dialog` with a switch for every kind. Two switches that nobody used together share one state, so typing in one box fills the other | `DeleteDialog` and `RenameDialog` are built from the same `Dialog`, which does not know them | Take the switches out of a notice, and build an error notice and an undo notice from it |
| Slot Pattern | Full, intermediate | A `Row` used by three pages. With only `children`, every page has to know the layout | `App` writes the parts in any order. `Row` places them, and a part that waits in its slot does not run | A dashboard panel with named places, a default, and a part that opens |
| Recursive Components | Full, intermediate | A file tree written with one `map` inside another. Files below the third level are missing, and nothing says so | Opening a folder runs that `Item` and the ones inside it. Closing it removes them, and what was open in them is forgotten | Shop categories of any depth, with the number of products in everything below |

## What could go wrong for a learner

Each line is a claim or a check in the lesson that owns it:

- A slot given `false`, `0` or a component that draws nothing (Slot Pattern).
- `null` for “nothing” where a slot has a default (Slot Pattern).
- Data that contains itself, and two folders with the same name (Recursive Components).
- A wrapper that loses `disabled` on the way to the button (Composition over Configuration).
- A dialog that is opened again and still holds what was typed last time (Composition over Configuration).

## Tasks

- [ ] **1. Composition over Configuration**
- [ ] **2. Slot Pattern**
- [ ] **3. Recursive Components**
- [ ] **4. Finish.** The path, the guide’s link, every new screen looked at in both themes and at phone width, `npm run check`, documents.
