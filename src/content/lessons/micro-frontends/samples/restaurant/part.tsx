import { createRoot } from 'react-dom/client'
import type { DayProps, Part } from '../contract'
import { Tables } from './tables'

export const mount: Part<DayProps>['mount'] = (element, props, onError) => {
  const root = createRoot(element, { onUncaughtError: onError })
  root.render(<Tables {...props} />)
  return {
    update: (next) => root.render(<Tables {...next} />),
    unmount: () => root.unmount(),
  }
}
