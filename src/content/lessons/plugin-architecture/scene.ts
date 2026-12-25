import type { Scene } from '@/engines/viz/scene-schema'

const at = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'panel', kind: 'component', label: 'Panel', shape: 'frame', at: [1.4, 0], about: 'The app. It knows its places, and no plugin.' },
    { id: 'place', kind: 'component', label: 'Place', shape: 'square', at: [1.4, 1], about: 'It reads the list, and draws the part of each plugin that belongs here.' },
    { id: 'air', kind: 'component', label: 'AirTile', shape: 'circle', at: [2.8, 1], about: 'The tile of Airo. It stands in a box of its own.' },
    { id: 'plugins', kind: 'state', label: 'plugins', shape: 'ring', at: [0, 1], about: 'The list of the registry. It lives outside React.' },
    { id: 'box', kind: 'component', label: 'PluginBox', shape: 'bar', at: [1.4, 2.1], about: 'The error boundary around the tile of Muddy.' },
    { id: 'soil', kind: 'component', label: 'SoilTile', shape: 'triangle', at: [2.8, 2.1], about: 'The tile of Muddy. It takes for granted that there is always a value.' },
  ],
  edges: [
    { id: 'panel-place', from: 'panel', to: 'place', kind: 'props' },
    { id: 'plugins-place', from: 'plugins', to: 'place', kind: 'event' },
    { id: 'place-air', from: 'place', to: 'air', kind: 'props' },
    { id: 'place-box', from: 'place', to: 'box', kind: 'renders' },
    { id: 'box-soil', from: 'box', to: 'soil', kind: 'props' },
  ],
  steps: [
    {
      id: 'open', title: 'The panel opens', caption: '`Place` reads the list, and finds one tile. The place for alarms looks too, and finds nothing.',
      set: { panel: { status: 'rendering', value: 'roof closed' }, place: { status: 'rendering' }, air: { status: 'rendering', value: '24 °C' }, plugins: { value: 'Air' }, box: { value: 'none' }, soil: { value: 'none' } },
      flow: ['panel-place', 'plugins-place', 'place-air'], code: at('panel.tsx', 12, 16), runs: ['Panel', 'Place', 'PluginBox', 'AirTile', 'Place'],
    },
    {
      id: 'join', title: 'A plugin joins', caption: 'The file of Muddy calls `register`. There is a new list, so React runs the places. **`Panel` does not run.**',
      set: { panel: { status: 'skipped' }, plugins: { status: 'active', value: 'Air, Soil' }, place: { status: 'rendering' }, air: { status: 'rendering' }, box: { status: 'rendering', value: 'fine' }, soil: { status: 'rendering', value: '31.0 %' } },
      flow: ['plugins-place', 'place-air', 'place-box', 'box-soil'], code: at('registry.ts', 17, 18), runs: ['Place', 'PluginBox', 'AirTile', 'PluginBox', 'SoilTile', 'Place'],
    },
    {
      id: 'fail', title: 'Its sensor is unplugged', caption: 'There is no value for the soil, and `SoilTile` throws. React looks for the nearest boundary above it.',
      set: { soil: { status: 'active', value: 'throws' }, box: { status: 'active' } },
      flow: ['box-soil'], code: at('makers.tsx', 19, 21),
    },
    {
      id: 'box', title: 'Only its box changes', caption: '`PluginBox` shows “Soil does not work”. The panel and the other tile stay.',
      set: { box: { status: 'active', value: 'failed' }, soil: { value: 'none' } },
      code: at('place.tsx', 16, 20),
    },
    {
      id: 'roof', title: 'The roof still opens', caption: 'Somebody opens the roof. Everything runs again, but not the tile that failed. Its box waits until somebody asks.',
      set: { panel: { status: 'rendering', value: 'roof open' }, place: { status: 'rendering' }, air: { status: 'rendering' }, box: { status: 'rendering' }, soil: { status: 'skipped' } },
      flow: ['panel-place', 'place-air', 'place-box'], code: at('panel.tsx', 9, 11), runs: ['Panel', 'Place', 'PluginBox', 'AirTile', 'PluginBox', 'Place'],
    },
    {
      id: 'leave', title: 'The plugin leaves', caption: '`register` gave back a function, and it takes the plugin out of the list. The box goes, and the failure with it.',
      set: { panel: { status: 'skipped' }, plugins: { status: 'active', value: 'Air' }, place: { status: 'rendering' }, air: { status: 'rendering' }, box: { value: 'none' } },
      flow: ['plugins-place', 'place-air'], code: at('registry.ts', 18, 18), runs: ['Place', 'PluginBox', 'AirTile', 'Place'],
    },
  ],
}
