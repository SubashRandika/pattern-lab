import type { Guide } from '@/content/schema'
import { guide as compoundOrConfiguration } from './compound-or-configuration/guide'

/** Every published comparison guide. */
export const guides: Guide[] = [compoundOrConfiguration]
