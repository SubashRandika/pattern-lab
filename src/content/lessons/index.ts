import type { Lesson } from '@/content/schema'
import { lesson as childrenComposition } from './children-composition/lesson'
import { lesson as compoundComponents } from './compound-components/lesson'
import { lesson as conditionalRendering } from './conditional-rendering/lesson'
import { lesson as controlledUncontrolled } from './controlled-uncontrolled/lesson'
import { lesson as customHooks } from './custom-hooks/lesson'
import { lesson as derivedState } from './derived-state/lesson'
import { lesson as effects } from './effects/lesson'
import { lesson as events } from './events/lesson'
import { lesson as howReactRenders } from './how-react-renders/lesson'
import { lesson as refs } from './refs/lesson'
import { lesson as renderProps } from './render-props/lesson'
import { lesson as rulesOfReact } from './rules-of-react/lesson'
import { lesson as stateBasics } from './state-basics/lesson'
import { lesson as stateReducer } from './state-reducer/lesson'
import { lesson as whereStateLives } from './where-state-lives/lesson'

/** Every published lesson, in the same order as `topics.ts`. */
export const lessons: Lesson[] = [stateBasics, howReactRenders, conditionalRendering, events, rulesOfReact, whereStateLives, derivedState, refs, effects, childrenComposition, controlledUncontrolled, customHooks, compoundComponents, renderProps, stateReducer]
