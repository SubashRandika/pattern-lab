import type { Guide } from '@/content/schema'
import { guide as compoundOrConfiguration } from './compound-or-configuration/guide'
import { guide as stateOrReducer } from './state-or-reducer/guide'

/** Every published comparison guide. */
export const guides: Guide[] = [compoundOrConfiguration, stateOrReducer]
