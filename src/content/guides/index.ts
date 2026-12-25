import type { Guide } from '@/content/schema'
import { guide as compoundOrConfiguration } from './compound-or-configuration/guide'
import { guide as contextOrStore } from './context-or-store/guide'
import { guide as controlledOrUncontrolled } from './controlled-or-uncontrolled/guide'
import { guide as featuresOrLayers } from './features-or-layers/guide'
import { guide as headlessOrPreStyled } from './headless-or-pre-styled/guide'
import { guide as hooksRenderPropsOrHocs } from './hooks-render-props-or-hocs/guide'
import { guide as memoizationOrCompiler } from './memoization-or-compiler/guide'
import { guide as serverOrClient } from './server-or-client/guide'
import { guide as stateOrReducer } from './state-or-reducer/guide'
import { guide as stateReducerOrMachine } from './state-reducer-or-machine/guide'
import { guide as suspenseOrConditional } from './suspense-or-conditional/guide'
import { guide as transitionOrDeferred } from './transition-or-deferred/guide'

/** Every published comparison guide. */
export const guides: Guide[] = [compoundOrConfiguration, stateOrReducer, transitionOrDeferred, suspenseOrConditional, contextOrStore, stateReducerOrMachine, serverOrClient, memoizationOrCompiler, featuresOrLayers, controlledOrUncontrolled, headlessOrPreStyled, hooksRenderPropsOrHocs]
