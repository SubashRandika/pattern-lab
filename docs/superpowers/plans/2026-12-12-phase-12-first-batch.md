# Phase 12: First Batch of Lessons

**Goal:** Publish three full beginner lessons, which complete the path React Design Patterns Foundations.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** In this session, one lesson after another. Each gets its samples, tests of every claim, a scene checked against real React, a challenge with wrong solutions, and its own commit.

## Constraints

- Content only. A change to the application is reported first.
- Existing lessons, addresses, the path Advanced React Patterns and saved progress stay as they are.
- Seven checks for each challenge, because the browser journeys expect that number.

## The lessons

| Lesson | The problem | What the visualization shows | The challenge |
| --- | --- | --- | --- |
| Children Composition | A card gets a prop for everything that a page wants in it | The page makes the content, the card places it, and the card's own state does not run the content again | Open up a closed card, and let it hide its content without losing what was typed |
| Controlled and Uncontrolled Components | A rating that keeps its own value cannot be cleared or limited by the page | Who holds the value, and the way a change travels, in both modes | Make one component work in both modes |
| Custom Hooks | Three components copy the same logic, and one copy never cleans up | Two components use one hook, and each gets its own state | Move copied logic into a hook that cleans up after itself |

## Tasks

- [x] **1. Children Composition**
- [x] **2. Controlled and Uncontrolled Components**
- [x] **3. Custom Hooks**
- [x] **4. The path** React Design Patterns Foundations
- [x] **5. Finish.** Every new screen looked at in both themes and at phone width, `npm run check`, documents.
