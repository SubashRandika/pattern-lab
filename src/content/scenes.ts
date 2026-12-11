import type { Scene } from '@/engines/viz/scene-schema'
import { scene as compoundComponents } from './lessons/compound-components/scene'
import { scene as renderProps } from './lessons/render-props/scene'
import { scene as stateReducer } from './lessons/state-reducer/scene'

/** Visualizations by topic id. Each moves into its full lesson in Phase 5. */
export const scenes: Record<string, Scene> = { 'compound-components': compoundComponents, 'render-props': renderProps, 'state-reducer': stateReducer }
