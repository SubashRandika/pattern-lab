# Phase 9: Quality

**Goal:** Find and fix what earlier phases missed, before delivery.

**Spec:** [IMPLEMENTATION_PLAN.md](../../IMPLEMENTATION_PLAN.md) Phase 9, CLAUDE.md sections 12, 13 and 14.

**Method:** In this session, without subagents. Measure or reproduce first, then fix, then keep a test.

## Found

| # | Area | Finding | How it was found |
| --- | --- | --- | --- |
| 1 | Security | Another site could embed `sandbox.html` without the `sandbox` attribute and run code in PatternLab's own origin, with its storage | A second server that does it |
| 2 | Security | The app trusted the form of messages from the sandbox. One bad message replaced the page with the error screen | A forged message |
| 3 | Data | A record that could not be saved was forgotten when the next one was saved, and the warning went away | Reading `store.ts` |
| 4 | Data | Two open tabs do not see each other's progress, so one could count a pass as unaided after the other showed the solution | Reading `store.ts` |
| 5 | Data | If the browser closes the database, nothing is saved until a reload | Reading `repository.ts` |
| 6 | Data | A draft from an older version of a lesson hides files added since | Reading `playground.tsx` |
| 7 | Accessibility | With forced colours (Windows contrast themes), progress, selected buttons and the diagram's lines lose their meaning | Screenshots |
| 8 | Accessibility | File and result tabs in the playground do not move with the arrow keys | Reading `playground.tsx` |
| 9 | Responsive | With larger text spacing at 320 px, three pages scroll sideways | Measured |
| 10 | Speed | Every page loads the code for menus, tabs and tooltips it does not use | Chunk analysis |
| 11 | Speed | The visualization's words appear late and push the page down | Measured: LCP 4.2 s, CLS 0.08 |
| 12 | Errors | A failure in the app's frame itself has no page of its own | Next.js documentation |

**Checked and fine:** flooding the console (longest pause 56 ms), known vulnerabilities in packages (none), page width at 320 px, target sizes.

**Found while fixing:** Enter did not check the answer on "find the line" questions, because the lines were outside the form.

**Not checked:** whether the links in "Further reading" still work. That needs requests to other sites, which were not allowed in this session.

## Tasks

- [x] **1. Sandbox security** (1, 2) and security headers for the app
- [x] **2. Data durability** (3 to 6)
- [x] **3. Accessibility and layout** (7 to 9), and the whole journey by keyboard
- [x] **4. Speed** (10, 11) and the playground's size
- [x] **5. Errors** (12)
- [x] **6. Visual consistency:** every screen, both themes, wide and narrow
- [x] **7. Finish:** `npm run check`, documents
