# PatternLab: Design System

Tokens live in `src/app/globals.css`, components in `src/components/ui/`. See every component and state at `/design-system`.

## Principles
1. **Glow marks one thing.** At most one glowing surface per screen: the next action or the active node.
2. **Blue acts, violet labels.** Blue is for actions, selection and active nodes. Violet is for categories and state.
3. **Colour is never alone.** Status also has an icon, label or line style.
4. **Code looks like code.** Ligatures are off, so `</` and `=>` appear as typed.

## Colour
Use semantic names (`bg-surface`, `text-fg-2`), never hex values. Dark uses the official palette. Light uses darker shades of the same hues, because the originals fail contrast on white.

| Role | Tokens |
| --- | --- |
| Surfaces, back to front | `inset`, `bg`, `surface`, `elevated` |
| Lines | `line` decorative, `control` for interactive edges |
| Text | `fg`, `fg-2` secondary, `fg-3` hints |
| Interaction | `accent`, `accent-hover`, `accent-soft`, `on-accent`, `hover`, `--focus` |
| Status | `success`, `warning`, `error`, `info` |
| Code | `--code-keyword`, `-string`, `-tag`, `-comment` |
| Visualization | `--viz-node`, `-edge`, `-active`, `-state` |

## Type
Space Grotesk for headings, Inter for text, JetBrains Mono for code and metadata. Fonts are bundled, so they work offline.

| Use | Size |
| --- | --- |
| Page title | 30 px, 36 px from 768 px wide |
| Section title | 24 px |
| Card title | 18–20 px |
| Body | 15 px, line height 1.6 |
| Code | 13 px, line height 24 px |
| Label | 12–14 px |

## Space, shape and depth
- Spacing uses Tailwind's 4 px scale: 8–12 inside controls, 16–24 between items, 32–40 between sections.
- Corners: 8 px for controls, 14 px for cards, full for badges.
- Borders separate surfaces. Shadow is only for floating layers.

## Motion
- 180 ms entrances. Motion shows what changed and is never decoration.
- Nothing loops except loading indicators.
- `prefers-reduced-motion` reduces every animation to an instant change.

## Icons
Lucide, 16 px beside text, hidden from screen readers when a label is present. Icon-only buttons need an `aria-label`.

## Responsive layout

| Width | Behaviour |
| --- | --- |
| Under 1024 px | Top bar with a menu. Lesson sections become a dropdown. Panels stack. |
| 1024 px and up | Fixed sidebar; lesson section list beside the content. |
| 1280 px and up | Content and code side by side in workspace sections. |

The Pattern Explorer has two layouts. **Reading** is one column, for Discover, Understand, Applications, Mistakes and Assessment. **Workspace** is two panels, for Visualize, Implementation, Playground and Challenge.

## Components
Button, Input, Select, Tabs, Tooltip, Dialog, Popover, Card, Badge, Progress, CodeBlock, LessonNav, Message (empty, error, success), Skeleton, PageHeader, Logo. Interactive ones use Radix UI for keyboard and screen-reader behaviour.

## Checks
With the app running, `node scripts/check-ui.mjs` tests every screen in both themes for accessibility, horizontal overflow and console errors. `BASE_URL` and `CHROME_PATH` are optional settings.
