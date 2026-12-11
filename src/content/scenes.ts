import type { Scene } from '@/engines/viz/scene-schema'
import { scene as renderProps } from './lessons/render-props/scene'
import { scene as stateReducer } from './lessons/state-reducer/scene'

/** Visualizations whose lessons are not written yet. */
export const scenes: Record<string, Scene> = { 'render-props': renderProps, 'state-reducer': stateReducer }
