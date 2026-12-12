# Phase 14: Third Batch of Lessons

**Goal:** Complete the path React Foundations: Where State Lives, Derived State, Refs, Effects, and Building Forms.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 and 13. One lesson after another, with tests of every claim and a commit for each.

## Constraints

- One change to the application, approved by the product owner: learner code may handle forms (D-66). The rest is content.
- Existing lessons, addresses, other paths and saved progress stay as they are. The path React Foundations grows from five lessons to ten (D-65).
- No example or mistake is taught twice. Each lesson names where a related idea has its own lesson.
- Seven checks for each challenge.

## The lessons

All five are full lessons.

| Lesson | The problem | What the visualization shows | The challenge |
| --- | --- | --- | --- |
| Where State Lives | A list and its details on one page, each with its own idea of what is selected | Two siblings, before and after their state moves up to the parent | Let two fields for the same amount agree |
| Derived State | A shopping list whose total, count and filter are stored, and drift apart | One change, and everything that follows from it in the same render | Remove the copies from a task list |
| Refs | A stopwatch that cannot be stopped, and a field that should get the focus | What a change to a ref does, next to a change to state | Build a stopwatch with laps |
| Effects | A chat that stays connected to the old room | Start and stop, when the room changes and when the chat leaves | Keep a page title and a connection in step |
| Building Forms | A sign-up form that loses, repeats and forgets what people type | From typing to sending, and what comes back | Build a booking form that can be trusted |

## Tasks

- [x] **1. Forms in the sandbox**, with a browser test for each way out
- [x] **2. Where State Lives**
- [x] **3. Derived State**
- [ ] **4. Refs**
- [ ] **5. Effects**
- [ ] **6. Building Forms**
- [ ] **7. Finish.** The path, every new screen looked at in both themes and at phone width, `npm run check`, documents.
