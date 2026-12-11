# PatternLab: Progress

Last updated: 2026-12-11

**Current phase:** 3, Core Application Screens. Started.

## Completed
- **Phase 0, specification.** Approved 2026-12-11.
- **Phase 1, design system.** Approved 2026-12-11. Tokens, both themes, logo, components, app shell, screen layouts.
- **Phase 2, foundation.** Approved 2026-12-11. Folder rules, saved progress, lesson validation, unit and browser tests, page size check.

## In progress
- Nothing

## Remaining
- Phases 3–10, in CLAUDE.md order; see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)

## How to check the project
`npm run check` runs everything: types, lint, unit tests, build, page sizes, browser tests.

## Known issues
- Screens in `src/prototypes/` are Phase 1 layouts, replaced in Phases 3–8. All three lessons show the same example.
- Browser tests run in Edge only; see D-16. The sandbox is not yet tested in Firefox or Safari.
- Pages load up to 183 KB of JavaScript against a 200 KB budget, so Motion (Phase 4) must load on demand.
- Two open tabs each show their own new activity until reloaded. Nothing is lost.
- npm warns that some ESLint plugins do not list ESLint 10 as supported. Linting works.

## Next actions
1. Phase 3: the seven core screens
