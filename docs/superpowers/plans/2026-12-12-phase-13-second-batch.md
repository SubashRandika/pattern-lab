# Phase 13: Second Batch of Lessons

**Goal:** Publish the first half of React Foundations: State Basics, How React Renders, Conditional Rendering, and Events.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phase 12. One lesson after another, with tests of every claim and a commit for each.

## Constraints

- Content only. A change to the application is reported first.
- Existing lessons, addresses, other paths and saved progress stay as they are.
- No example or mistake is taught twice. Each lesson names where a related idea has its own lesson.
- Seven checks for each challenge.

## The lessons

| Lesson | Format | The problem | What the visualization shows | The challenge |
| --- | --- | --- | --- | --- |
| State Basics | Full | A ticket counter that changes its value, and the page does not | Two updates in one click, by value and by function, and the queue between them | Repair a basket that changes its state directly |
| How React Renders | Full | A search page in which everything runs at each letter, also what did not change | Trigger, render and commit: what runs, and what changes on the screen | Keep a slow report from running when it has nothing new to show |
| Conditional Rendering | Short | An inbox that shows a lonely 0, and loses what was typed while it loads | None. The playground shows it | None |
| Events | Full | A dialog that closes when you click inside it | One click on its way up, and when React renders | A field for tags, with keys, clicks and a form around it |

## Decision

React Foundations is published with its five finished lessons: these four and Rules of React. It becomes the first path, because its lessons are the easiest. The other five follow in the next batch.

## Tasks

- [x] **1. State Basics**
- [x] **2. How React Renders**
- [x] **3. Conditional Rendering**
- [x] **4. Events**
- [x] **5. The path** React Foundations
- [ ] **6. Finish.** Every new screen looked at in both themes and at phone width, `npm run check`, documents.
